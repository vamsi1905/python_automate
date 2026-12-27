import contextlib
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import menu  # noqa: E402
from progress_tracker import GAMES, ProgressTracker  # noqa: E402


class InTemporaryFolder(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        before = os.getcwd()
        self.addCleanup(os.chdir, before)
        os.chdir(folder.name)
        self.output = io.StringIO()
        quiet = contextlib.redirect_stdout(self.output)
        quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)


class ProgressTrackerTests(InTemporaryFolder):
    def setUp(self):
        super().setUp()
        self.tracker = ProgressTracker()
        self.tracker.add_student("Asha")

    def current(self, name="Asha"):
        return self.tracker.data["students"][name]["current_game"]

    def test_progress_survives_a_restart(self):
        self.tracker.mark_game_complete("Asha", "1")
        self.tracker.add_note("Asha", "அருமை, helped a friend")
        again = ProgressTracker()
        self.assertEqual(again.data, self.tracker.data)
        self.assertEqual(os.listdir("."), ["student_progress.json"])

    def test_rejects_duplicate_blank_and_unknown(self):
        self.assertFalse(self.tracker.add_student("  Asha "))
        self.assertFalse(self.tracker.add_student("   "))
        self.assertFalse(self.tracker.mark_game_complete("Nobody", "1"))
        self.assertFalse(self.tracker.mark_game_complete("Asha", "9"))
        self.assertFalse(self.tracker.add_note("Nobody", "x"))
        self.assertEqual(list(self.tracker.data["students"]), ["Asha"])

    def test_current_game_is_the_first_unfinished_one(self):
        self.tracker.mark_game_complete("Asha", "3")
        self.assertEqual(self.current(), "1")
        self.tracker.mark_game_complete("Asha", "1")
        self.assertEqual(self.current(), "2")

    def test_all_complete(self):
        for number in GAMES:
            self.tracker.mark_game_complete("Asha", number)
        self.assertEqual(self.current(), "All Complete!")
        self.tracker.show_class_summary()
        self.assertIn("6/6", self.output.getvalue())

    def test_marking_twice_counts_once(self):
        self.tracker.mark_game_complete("Asha", "1")
        self.tracker.mark_game_complete("Asha", "1")
        self.assertEqual(len(self.tracker.data["students"]["Asha"]["completed_games"]), 1)

    def test_file_from_before_game_six(self):
        five = {n: g for n, g in GAMES.items() if n != "6"}
        done = {n: {"game_name": g, "completion_date": "2026-01-01 10:00:00"} for n, g in five.items()}
        old = {"games": five, "students": {"Ravi": {
            "added_date": "2026-01-01", "completed_games": done,
            "current_game": "All Complete!", "notes": ""}}}
        Path("old.json").write_text(json.dumps(old), encoding="utf-8")
        tracker = ProgressTracker("old.json")
        self.assertEqual(tracker.data["games"]["6"], "Voice Math Quiz")
        self.assertEqual(tracker.data["students"]["Ravi"]["current_game"], "6")

    def test_damaged_file_is_left_alone(self):
        Path("bad.json").write_text('{"students": {', encoding="utf-8")
        with self.assertRaises(SystemExit):
            ProgressTracker("bad.json")
        self.assertEqual(Path("bad.json").read_text(encoding="utf-8"), '{"students": {')

    def test_report(self):
        self.tracker.mark_game_complete("Asha", "2")
        self.tracker.show_student_progress("Asha")
        self.tracker.export_report("report.txt")
        report = Path("report.txt").read_text(encoding="utf-8")
        self.assertIn("Progress: 1/6 games", report)
        self.assertIn("Current: 1. Chase Game", report)
        self.assertIn("• Catch Game", report)


class MenuTests(InTemporaryFolder):
    def test_worksheet_for_every_game(self):
        for number, name in GAMES.items():
            menu.generate_worksheet(int(number))
            text = Path(f"worksheet_{name.replace(' ', '_')}.txt").read_text(encoding="utf-8")
            self.assertIn("☐", text)

    def test_certificate_names_are_safe_file_names(self):
        for student in ["A/B: C?", "../up", "முருகன்", "???"]:
            menu.generate_certificate(student, "Pong Game")
        files = os.listdir(".")
        self.assertEqual(len(files), 4)
        self.assertIn("certificate_முருகன்_Pong_Game.txt", files)
        self.assertIn("certificate_student_Pong_Game.txt", files)


if __name__ == "__main__":
    unittest.main()
