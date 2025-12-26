#!/usr/bin/env python3
"""
Student Progress Tracker for Scratch 3 Games
Track which students have completed which games
"""

import json
import os
from datetime import datetime

class ProgressTracker:
    def __init__(self, filename='student_progress.json'):
        self.filename = filename
        self.data = self.load_data()

    def load_data(self):
        """Load existing progress data or create new"""
        if os.path.exists(self.filename):
            with open(self.filename, 'r') as f:
                return json.load(f)
        return {
            "students": {},
            "games": {
                "1": "Chase Game",
                "2": "Catch Game",
                "3": "Maze Game",
                "4": "Clicker Game",
                "5": "Pong Game"
            }
        }

    def save_data(self):
        """Save progress data to file"""
        with open(self.filename, 'w') as f:
            json.dump(self.data, f, indent=2)
        print(f"Progress saved to {self.filename}")

    def add_student(self, name):
        """Add a new student"""
        if name in self.data["students"]:
            print(f"Student {name} already exists!")
            return False

        self.data["students"][name] = {
            "added_date": datetime.now().strftime("%Y-%m-%d"),
            "completed_games": {},
            "current_game": None,
            "notes": ""
        }
        self.save_data()
        print(f"Added student: {name}")
        return True

    def mark_game_complete(self, student_name, game_number):
        """Mark a game as complete for a student"""
        if student_name not in self.data["students"]:
            print(f"Student {student_name} not found!")
            return False

        if game_number not in self.data["games"]:
            print(f"Invalid game number: {game_number}")
            return False

        game_name = self.data["games"][game_number]
        self.data["students"][student_name]["completed_games"][game_number] = {
            "game_name": game_name,
            "completion_date": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

        # Update current game to next one
        next_game = str(int(game_number) + 1)
        if next_game in self.data["games"]:
            self.data["students"][student_name]["current_game"] = next_game
        else:
            self.data["students"][student_name]["current_game"] = "All Complete!"

        self.save_data()
        print(f"{student_name} completed {game_name}!")
        return True

    def show_student_progress(self, student_name):
        """Display progress for a single student"""
        if student_name not in self.data["students"]:
            print(f"Student {student_name} not found!")
            return

        student = self.data["students"][student_name]
        print("\n" + "=" * 60)
        print(f"PROGRESS REPORT: {student_name}")
        print("=" * 60)
        print(f"Enrolled: {student['added_date']}")
        print(f"Games Completed: {len(student['completed_games'])}/5")
        print(f"Current Game: {student['current_game'] or 'Not started'}")

        if student["completed_games"]:
            print("\nCompleted Games:")
            for game_num in sorted(student["completed_games"].keys()):
                game = student["completed_games"][game_num]
                print(f"  ✓ {game['game_name']} - {game['completion_date']}")

        if student["notes"]:
            print(f"\nNotes: {student['notes']}")

        print("=" * 60 + "\n")

    def show_class_summary(self):
        """Show summary of all students"""
        if not self.data["students"]:
            print("No students enrolled yet!")
            return

        print("\n" + "=" * 60)
        print("CLASS SUMMARY")
        print("=" * 60)
        print(f"Total Students: {len(self.data['students'])}\n")

        for name, data in sorted(self.data["students"].items()):
            completed = len(data["completed_games"])
            current = data["current_game"] or "Not started"
            progress_bar = self.create_progress_bar(completed, 5)
            print(f"{name:30} {progress_bar} {completed}/5 | Current: {current}")

        print("=" * 60 + "\n")

    def create_progress_bar(self, completed, total, width=10):
        """Create a visual progress bar"""
        filled = int((completed / total) * width)
        bar = "█" * filled + "░" * (width - filled)
        return f"[{bar}]"

    def add_note(self, student_name, note):
        """Add a note for a student"""
        if student_name not in self.data["students"]:
            print(f"Student {student_name} not found!")
            return False

        self.data["students"][student_name]["notes"] = note
        self.save_data()
        print(f"Note added for {student_name}")
        return True

    def export_report(self, filename=None):
        """Export a detailed text report"""
        if filename is None:
            filename = f"progress_report_{datetime.now().strftime('%Y%m%d')}.txt"

        with open(filename, 'w') as f:
            f.write("SCRATCH 3 GAMES - PROGRESS REPORT\n")
            f.write(f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
            f.write("=" * 60 + "\n\n")

            for name, data in sorted(self.data["students"].items()):
                f.write(f"Student: {name}\n")
                f.write(f"Enrolled: {data['added_date']}\n")
                f.write(f"Progress: {len(data['completed_games'])}/5 games\n")
                f.write(f"Current: {data['current_game'] or 'Not started'}\n")

                if data["completed_games"]:
                    f.write("\nCompleted:\n")
                    for game_num in sorted(data["completed_games"].keys()):
                        game = data["completed_games"][game_num]
                        f.write(f"  • {game['game_name']} ({game['completion_date']})\n")

                if data["notes"]:
                    f.write(f"\nNotes: {data['notes']}\n")

                f.write("\n" + "-" * 60 + "\n\n")

        print(f"Report exported to {filename}")


def main():
    """Main interactive menu"""
    tracker = ProgressTracker()

    while True:
        print("\n" + "=" * 60)
        print("STUDENT PROGRESS TRACKER")
        print("=" * 60)
        print("1. Add Student")
        print("2. Mark Game Complete")
        print("3. View Student Progress")
        print("4. View Class Summary")
        print("5. Add Student Note")
        print("6. Export Report")
        print("7. Exit")
        print()

        choice = input("Enter choice (1-7): ")

        if choice == '1':
            name = input("Enter student name: ")
            tracker.add_student(name)

        elif choice == '2':
            name = input("Enter student name: ")
            print("\nGames:")
            for num, game in tracker.data["games"].items():
                print(f"  {num}. {game}")
            game_num = input("Enter game number (1-5): ")
            tracker.mark_game_complete(name, game_num)

        elif choice == '3':
            name = input("Enter student name: ")
            tracker.show_student_progress(name)
            input("Press Enter to continue...")

        elif choice == '4':
            tracker.show_class_summary()
            input("Press Enter to continue...")

        elif choice == '5':
            name = input("Enter student name: ")
            note = input("Enter note: ")
            tracker.add_note(name, note)

        elif choice == '6':
            tracker.export_report()

        elif choice == '7':
            print("Goodbye!")
            break

        else:
            print("Invalid choice. Try again.")


if __name__ == "__main__":
    main()
