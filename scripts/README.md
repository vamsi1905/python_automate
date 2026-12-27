# Python Helper Scripts

These scripts help educators and parents track student progress and generate educational materials.

## Available Scripts

### 1. menu.py
Interactive menu with various helpful tools:
- View game overviews
- Generate completion certificates
- Create class rosters
- Generate printable worksheets
- Scratch concepts reference

**Usage:**
```bash
python3 scripts/menu.py
```

### 2. progress_tracker.py
Track student progress through the games:
- Add/manage students
- Mark games as complete
- View individual and class progress
- Export reports

**Usage:**
```bash
python3 scripts/progress_tracker.py
```

Data is saved in `student_progress.json` and persists between runs. It holds students' names, so git ignores it; do not share it.

## Requirements

- Python 3.6 or higher
- No external dependencies (uses only standard library)

## Examples

### Generate a Certificate
```bash
python3 scripts/menu.py
# Select option 2
# Enter student name and game number
```

### Track Class Progress
```bash
python3 scripts/progress_tracker.py
# Add students with option 1
# Mark completions with option 2
# View class summary with option 4
```

## Features

- **Certificates**: Printable completion certificates for motivation
- **Worksheets**: Reflection worksheets for each game
- **Progress Tracking**: JSON-based student progress database
- **Reports**: Exportable progress reports for parents/admin
- **Class Management**: Roster creation and management

## Tips for Educators

1. **Start of Class**: Use `progress_tracker.py` to add all students
2. **During Class**: Students work through tutorials at their own pace
3. **End of Class**: Update progress and generate certificates for completions
4. **Weekly**: Export progress reports to share with administration

## File Outputs

Scripts create these files:
- `certificate_*.txt` - Student certificates
- `worksheet_*.txt` - Game worksheets
- `class_roster_*.txt` - Class rosters
- `progress_report_*.txt` - Progress reports
- `student_progress.json` - Progress database (updated automatically)
