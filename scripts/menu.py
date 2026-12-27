#!/usr/bin/env python3
"""
Scratch 3 Games Helper Menu
Interactive menu for educators and students
"""

import os
import sys
import unicodedata
from datetime import datetime

def clear_screen():
    """Clear the terminal screen"""
    os.system('cls' if os.name == 'nt' else 'clear')

def print_header():
    """Print the application header"""
    clear_screen()
    print("=" * 60)
    print(" " * 15 + "SCRATCH 3 GAMES HELPER")
    print(" " * 10 + "Educational Tools for Teachers & Students")
    print("=" * 60)
    print()

def safe_filename(text):
    """Keep letters of any language, digits, - and _ so any name can be saved"""
    kept = "".join(c for c in text.strip().replace(" ", "_")
                   if c in "-_" or unicodedata.category(c)[0] in "LMN")
    return kept or "student"

def generate_certificate(student_name, game_name):
    """Generate a completion certificate"""
    certificate = f"""
{'=' * 60}
                    CERTIFICATE OF COMPLETION
{'=' * 60}

                    This certifies that

                    {student_name.upper()}

                has successfully completed the

                    {game_name.upper()}

                Scratch 3 Programming Tutorial

                Date: {datetime.now().strftime('%B %d, %Y')}

{'=' * 60}
        Keep coding and creating amazing projects!
{'=' * 60}
    """

    # Save to file
    filename = f"certificate_{safe_filename(student_name)}_{safe_filename(game_name)}.txt"
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(certificate)

    print(certificate)
    print(f"\nCertificate saved as: {filename}")

def show_game_overview():
    """Display overview of all games"""
    games = {
        1: {
            "name": "Chase Game",
            "difficulty": "Beginner",
            "time": "30-40 min",
            "concepts": "Movement, Events, Collision Detection"
        },
        2: {
            "name": "Catch Game",
            "difficulty": "Beginner-Intermediate",
            "time": "45-60 min",
            "concepts": "Variables, Cloning, Scoring, Timers"
        },
        3: {
            "name": "Maze Game",
            "difficulty": "Intermediate",
            "time": "45-60 min",
            "concepts": "Collision Detection, Level Design, Conditionals"
        },
        4: {
            "name": "Clicker Game",
            "difficulty": "Intermediate",
            "time": "60-75 min",
            "concepts": "Complex Variables, Math, Game Economy"
        },
        5: {
            "name": "Pong Game",
            "difficulty": "Advanced",
            "time": "60-90 min",
            "concepts": "Physics, AI, Competitive Gameplay"
        },
        6: {
            "name": "Voice Math Quiz",
            "difficulty": "All levels",
            "time": "45-60 min",
            "concepts": "Asking Questions, Random Numbers, Checking Answers"
        }
    }

    print("\nAVAILABLE GAMES:")
    print("-" * 60)
    for num, game in games.items():
        print(f"\n{num}. {game['name']}")
        print(f"   Difficulty: {game['difficulty']}")
        print(f"   Time: {game['time']}")
        print(f"   Concepts: {game['concepts']}")
    print("-" * 60)

def create_class_roster():
    """Create a class roster for tracking progress"""
    print("\nCREATE CLASS ROSTER")
    print("-" * 60)

    num_students = input("How many students in your class? ")
    try:
        num_students = int(num_students)
    except ValueError:
        print("Invalid number. Please try again.")
        return

    roster = []
    print(f"\nEnter {num_students} student names:")
    for i in range(num_students):
        name = input(f"Student {i+1}: ")
        roster.append({
            "name": name,
            "games_completed": [],
            "current_game": None
        })

    # Save roster
    filename = f"class_roster_{datetime.now().strftime('%Y%m%d')}.txt"
    with open(filename, 'w', encoding='utf-8') as f:
        f.write("SCRATCH 3 GAMES - CLASS ROSTER\n")
        f.write(f"Created: {datetime.now().strftime('%B %d, %Y')}\n")
        f.write("=" * 60 + "\n\n")
        for student in roster:
            f.write(f"Student: {student['name']}\n")
            f.write(f"Games Completed: {len(student['games_completed'])}/6\n")
            f.write("-" * 40 + "\n")

    print(f"\nRoster created successfully!")
    print(f"Saved as: {filename}")

def generate_worksheet(game_number):
    """Generate a printable worksheet for a game"""
    games = {
        1: "Chase Game",
        2: "Catch Game",
        3: "Maze Game",
        4: "Clicker Game",
        5: "Pong Game",
        6: "Voice Math Quiz"
    }

    if game_number not in games:
        print("Invalid game number!")
        return

    game_name = games[game_number]

    worksheet = f"""
{'=' * 60}
                SCRATCH 3 WORKSHEET
                {game_name.upper()}
{'=' * 60}

Student Name: _____________________________________________

Date: ____________________________________________________

BEFORE YOU START:
☐ I have opened Scratch 3 (scratch.mit.edu)
☐ I have created a new project
☐ I have the tutorial open

WHILE YOU CODE:

What sprites did you use?
1. ________________________________________________________
2. ________________________________________________________
3. ________________________________________________________

What is the most important code block you learned?
____________________________________________________________
____________________________________________________________

CHALLENGES:

☐ I completed the basic game
☐ I tried an easy challenge
☐ I tried a medium challenge
☐ I tried a hard challenge
☐ I added my own creative feature

What was your favorite part of making this game?
____________________________________________________________
____________________________________________________________
____________________________________________________________

What was the most challenging part?
____________________________________________________________
____________________________________________________________
____________________________________________________________

NEXT STEPS:

What game ideas do you have for your next project?
____________________________________________________________
____________________________________________________________
____________________________________________________________

{'=' * 60}
    """

    filename = f"worksheet_{game_name.replace(' ', '_')}.txt"
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(worksheet)

    print(worksheet)
    print(f"\nWorksheet saved as: {filename}")

def show_scratch_concepts():
    """Display Scratch concepts reference"""
    print("\nSCRATCH 3 CONCEPTS REFERENCE")
    print("=" * 60)

    concepts = {
        "Events": [
            "when green flag clicked",
            "when this sprite clicked",
            "when key pressed",
            "when backdrop switches to"
        ],
        "Motion": [
            "move (10) steps",
            "turn (15) degrees",
            "go to x: y:",
            "change x/y by",
            "point towards"
        ],
        "Looks": [
            "say/think",
            "show/hide",
            "switch costume/backdrop",
            "change size/color effects"
        ],
        "Control": [
            "forever",
            "repeat (10)",
            "if/then/else",
            "wait",
            "stop"
        ],
        "Sensing": [
            "touching?",
            "key pressed?",
            "mouse x/y",
            "ask and wait",
            "of [sprite]"
        ],
        "Variables": [
            "set variable to",
            "change variable by",
            "show/hide variable",
            "create lists"
        ],
        "Operators": [
            "arithmetic (+, -, *, /)",
            "comparisons (<, >, =)",
            "and/or/not",
            "join, letter of, length"
        ]
    }

    for category, blocks in concepts.items():
        print(f"\n{category.upper()}")
        print("-" * 40)
        for block in blocks:
            print(f"  • {block}")

    print("\n" + "=" * 60)

def main():
    """Main menu loop"""
    # Windows consoles that are not UTF-8 would otherwise crash on the boxes
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    while True:
        print_header()
        print("MAIN MENU:")
        print("1. View Game Overview")
        print("2. Generate Completion Certificate")
        print("3. Create Class Roster")
        print("4. Generate Game Worksheet")
        print("5. Scratch Concepts Reference")
        print("6. Exit")
        print()

        choice = input("Enter your choice (1-6): ")

        if choice == '1':
            print_header()
            show_game_overview()
            input("\nPress Enter to continue...")

        elif choice == '2':
            print_header()
            student_name = input("Enter student name: ")
            print("\nWhich game did they complete?")
            show_game_overview()
            game_num = input("\nEnter game number (1-6): ")
            games = {
                "1": "Chase Game",
                "2": "Catch Game",
                "3": "Maze Game",
                "4": "Clicker Game",
                "5": "Pong Game",
                "6": "Voice Math Quiz"
            }
            if game_num in games:
                print_header()
                generate_certificate(student_name, games[game_num])
            else:
                print("Invalid game number!")
            input("\nPress Enter to continue...")

        elif choice == '3':
            print_header()
            create_class_roster()
            input("\nPress Enter to continue...")

        elif choice == '4':
            print_header()
            print("Generate worksheet for which game?")
            show_game_overview()
            game_num = input("\nEnter game number (1-6): ")
            try:
                game_num = int(game_num)
                print_header()
                generate_worksheet(game_num)
            except ValueError:
                print("Invalid game number!")
            input("\nPress Enter to continue...")

        elif choice == '5':
            print_header()
            show_scratch_concepts()
            input("\nPress Enter to continue...")

        elif choice == '6':
            print_header()
            print("Thank you for using Scratch 3 Games Helper!")
            print("Happy coding!")
            sys.exit(0)

        else:
            print("Invalid choice. Please try again.")
            input("\nPress Enter to continue...")

if __name__ == "__main__":
    main()
