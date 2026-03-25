const mongoose = require('mongoose');
const Team = require('./models/Team');
const Problem = require('./models/Problem');
const Event = require('./models/Event');
require('dotenv').config();

const problems = [
  {
    id: 1, category: "Knight Shortest Path (BFS)",
    title: "Knight's Fastest Route",
    description: "A knight is placed on a standard 8×8 chessboard at position a1 (0,0). Find the minimum number of moves for the knight to reach h8 (7,7). A knight moves in an L-shape: 2 squares in one direction and 1 square perpendicular.",
    inputFormat: "No input required. Fixed start: a1 (0,0), Fixed end: h8 (7,7)",
    outputFormat: "A single integer: the minimum number of knight moves",
    sampleInput: "Start: a1, End: h8",
    sampleOutput: "6",
    constraints: "Board is 8x8. Knight cannot leave the board.",
    answer: "6"
  },
  {
    id: 2, category: "Rook Traversal",
    title: "Rook's Minimum Moves",
    description: "A rook starts at a1 (0,0) on an 8×8 board. It must visit all 4 corner squares: a1(0,0), a8(0,7), h1(7,0), h8(7,7) and return to a1. What is the minimum number of moves needed to visit all 4 corners and return to start?",
    inputFormat: "No input required.",
    outputFormat: "A single integer: minimum moves",
    sampleInput: "Corners: a1, a8, h1, h8",
    sampleOutput: "4",
    constraints: "Rook moves any number of squares horizontally or vertically.",
    answer: "4"
  },
  {
    id: 3, category: "Bishop Diagonal Logic",
    title: "Bishop's Reachability",
    description: "A bishop is placed at d4 (3,3) on an 8×8 chessboard. How many total squares (including d4 itself) can the bishop reach in EXACTLY 2 moves or less? Include the starting square.",
    inputFormat: "No input required. Bishop at d4 (3,3).",
    outputFormat: "A single integer: number of reachable squares",
    sampleInput: "Bishop position: d4",
    sampleOutput: "20",
    constraints: "Bishop moves diagonally. Cannot leave the board.",
    answer: "20"
  },
  {
    id: 4, category: "Knight Tour (Backtracking)",
    title: "Knight Tour Start Count",
    description: "In a Knight's Tour on an 8×8 board, a knight must visit every square exactly once. If the knight starts at a1 (0,0), what is the minimum number of the first move options available from a1? (i.e., how many valid first moves does the knight have from corner a1?)",
    inputFormat: "No input required. Knight starts at a1.",
    outputFormat: "A single integer",
    sampleInput: "Knight at a1 (0,0)",
    sampleOutput: "2",
    constraints: "Standard 8x8 board. Knight moves in L-shape.",
    answer: "2"
  },
  {
    id: 5, category: "Queen Coverage",
    title: "Queen's Attack Squares",
    description: "A queen is placed at d4 (row=3, col=3) on an 8×8 chessboard. How many squares can the queen attack from this position? (Do not count the queen's own square.)",
    inputFormat: "No input required. Queen at d4.",
    outputFormat: "A single integer",
    sampleInput: "Queen at d4 (3,3)",
    sampleOutput: "27",
    constraints: "Queen moves horizontally, vertically, and diagonally.",
    answer: "27"
  },
  {
    id: 6, category: "King Safety Detection",
    title: "King in Check?",
    description: "A King is at e1 (4,0). There is a Rook at e8 (4,7) belonging to the opponent. Is the King in check? Answer with YES or NO.",
    inputFormat: "King at e1, Enemy Rook at e8",
    outputFormat: "YES or NO",
    sampleInput: "King: e1, Rook: e8",
    sampleOutput: "YES",
    constraints: "Rook attacks along same row or column.",
    answer: "YES"
  },
  {
    id: 7, category: "Pawn Logic",
    title: "Pawn Promotion Moves",
    description: "A white pawn is at e2 (4,1). How many moves does it take for the pawn to reach e8 (promotion square), moving straight forward only (no captures)?",
    inputFormat: "No input required. Pawn at e2, target e8.",
    outputFormat: "A single integer",
    sampleInput: "Pawn: e2, Target: e8",
    sampleOutput: "6",
    constraints: "Pawn moves 1 square forward. First move can be 2 squares (counts as 1 move).",
    answer: "5"
  },
  {
    id: 8, category: "Grid Obstacles",
    title: "Knight with Blocked Squares",
    description: "A knight is at a1 (0,0). Squares d4 (3,3) and e5 (4,4) are blocked (cannot be landed on). What is the minimum number of moves for the knight to reach h8 (7,7)? If impossible, write -1.",
    inputFormat: "Blocked: d4(3,3), e5(4,4). Start: a1, End: h8",
    outputFormat: "A single integer",
    sampleInput: "Start:a1 End:h8 Blocked:d4,e5",
    sampleOutput: "6",
    constraints: "Knight cannot land on blocked squares.",
    answer: "6"
  },
  {
    id: 9, category: "Parity Logic",
    title: "Chess Square Color",
    description: "On a standard chessboard, a1 is a dark square. A square at position (row, col) is dark if (row+col) is even. How many dark squares are there on an 8×8 chessboard?",
    inputFormat: "No input required.",
    outputFormat: "A single integer",
    sampleInput: "8x8 board",
    sampleOutput: "32",
    constraints: "Row and col are 0-indexed (0 to 7).",
    answer: "32"
  },
  {
    id: 10, category: "Graph Reachability",
    title: "Knight Reachability in 3 Moves",
    description: "A knight is at a1 (0,0). How many distinct squares (including a1) can the knight reach in AT MOST 3 moves on an 8×8 board?",
    inputFormat: "No input required. Knight at a1.",
    outputFormat: "A single integer",
    sampleInput: "Knight at a1, max 3 moves",
    sampleOutput: "22",
    constraints: "Board is 8x8. Count unique squares visited.",
    answer: "22"
  },
  {
    id: 11, category: "N-Queens",
    title: "N-Queens Solutions",
    description: "In the classic N-Queens problem, how many distinct solutions exist for placing 4 queens on a 4×4 chessboard such that no two queens attack each other?",
    inputFormat: "N = 4",
    outputFormat: "A single integer",
    sampleInput: "4",
    sampleOutput: "2",
    constraints: "No two queens share the same row, column, or diagonal.",
    answer: "2"
  },
  {
    id: 12, category: "Check Detection",
    title: "Multiple Attackers",
    description: "A King is at e4 (4,3). Enemy pieces: Bishop at b1 (1,0), Rook at e7 (4,6), Knight at d2 (3,1). How many of these enemy pieces are currently giving check to the King?",
    inputFormat: "King: e4. Enemies: Bishop b1, Rook e7, Knight d2",
    outputFormat: "A single integer",
    sampleInput: "King:e4 Bishop:b1 Rook:e7 Knight:d2",
    sampleOutput: "2",
    constraints: "Check each piece independently.",
    answer: "2"
  },
  {
    id: 13, category: "Encoding Problems",
    title: "Chess Coordinate Encoder",
    description: "Chess squares are labeled a1–h8. Encode each square as: column_index * 8 + row_index (0-indexed, a=0, 1=0). What is the encoded value of square f6?",
    inputFormat: "Square: f6",
    outputFormat: "A single integer",
    sampleInput: "f6",
    sampleOutput: "45",
    constraints: "a=0,b=1,...,h=7. Row: 1=0,...,8=7",
    answer: "45"
  },
  {
    id: 14, category: "Path Encryption",
    title: "Knight Path Hash",
    description: "A knight travels: a1→b3→c5→d7→e5→f7→h8. Assign each square a value = col_index + row_index. Sum all values along this path (including start and end). What is the total?",
    inputFormat: "Path: a1→b3→c5→d7→e5→f7→h8",
    outputFormat: "A single integer",
    sampleInput: "a1 b3 c5 d7 e5 f7 h8",
    sampleOutput: "38",
    constraints: "col: a=0..h=7, row: 1=0..8=7",
    answer: "38"
  },
  {
    id: 15, category: "Multi-piece Mapping",
    title: "Combined Piece Coverage",
    description: "A Rook at a1 and a Bishop at h8 are placed on an empty 8×8 board. How many unique squares do they collectively attack? (Don't count their own squares, and don't double-count shared squares.)",
    inputFormat: "Rook at a1(0,0), Bishop at h8(7,7)",
    outputFormat: "A single integer",
    sampleInput: "Rook:a1, Bishop:h8",
    sampleOutput: "27",
    constraints: "Count unique attacked squares only.",
    answer: "27"
  },
  {
    id: 16, category: "Decision Tree (Escape Checkmate)",
    title: "King Escape Options",
    description: "A King is at e1 (4,0). All surrounding squares are: d1,f1,d2,e2,f2. Enemy Rooks are at a2(0,1) and h2(7,1). Which squares can the King safely move to? Count them.",
    inputFormat: "King:e1, Enemy Rooks at a2 and h2",
    outputFormat: "A single integer: count of safe escape squares",
    sampleInput: "King:e1 Rooks:a2,h2",
    sampleOutput: "3",
    constraints: "King cannot move to squares attacked by enemy rooks. Rooks attack entire row/column.",
    answer: "3"
  },
  {
    id: 17, category: "Pattern Generation",
    title: "Chessboard Pattern Sum",
    description: "Label each square of an 8×8 chessboard with 1 if it's a light square and 0 if dark. a1 is dark. Sum all values across the entire board.",
    inputFormat: "No input. Standard 8x8 board.",
    outputFormat: "A single integer",
    sampleInput: "8x8 chessboard",
    sampleOutput: "32",
    constraints: "Light square: (row+col) is odd. Dark: (row+col) is even.",
    answer: "32"
  },
  {
    id: 18, category: "Final Vault",
    title: "The Final Vault – Chess Master Challenge",
    description: "FINAL CHALLENGE: An 8×8 board has a Knight at a1(0,0) and a target at h8(7,7). Blocked squares: c3(2,2), d4(3,3), e5(4,4), f6(5,5). Find the minimum knight moves from a1 to h8 avoiding blocked squares. If unreachable, write -1.",
    inputFormat: "Start:a1 End:h8 Blocked:c3,d4,e5,f6",
    outputFormat: "A single integer",
    sampleInput: "Start:a1 End:h8 Blocked:c3,d4,e5,f6",
    sampleOutput: "6",
    constraints: "Knight cannot land on blocked squares. Standard L-move.",
    answer: "6"
  },
  {
    id: 19, category: "Queen Coverage",
    title: "Queen Corner Coverage",
    description: "A queen is placed at a1 (0,0) on an 8×8 board. How many squares can it attack from this corner position? (Do not include a1 itself.)",
    inputFormat: "Queen at a1 (0,0)",
    outputFormat: "A single integer",
    sampleInput: "Queen at a1",
    sampleOutput: "21",
    constraints: "Queen attacks row, column, and both diagonals.",
    answer: "21"
  },
  {
    id: 20, category: "Knight Shortest Path (BFS)",
    title: "Knight: Center to Corner",
    description: "A knight is at e4 (4,3) — near the center of the board. What is the minimum number of moves to reach a1 (0,0)?",
    inputFormat: "Start: e4 (4,3), End: a1 (0,0)",
    outputFormat: "A single integer",
    sampleInput: "Start:e4 End:a1",
    sampleOutput: "3",
    constraints: "Standard 8x8 board. Knight moves in L-shape.",
    answer: "3"
  }
];

const teams = [
  { teamName: "AlphaKnights", problemId: 1 },
  { teamName: "BishopBrains", problemId: 2 },
  { teamName: "CastleCoders", problemId: 3 },
  { teamName: "DiagonalDuo", problemId: 4 },
  { teamName: "EightQueens", problemId: 5 },
  { teamName: "FortressTeam", problemId: 6 },
  { teamName: "GrandMasters", problemId: 7 },
  { teamName: "HexagonHackers", problemId: 8 },
  { teamName: "IronRooks", problemId: 9 },
  { teamName: "JadeKings", problemId: 10 },
  { teamName: "KnightRiders", problemId: 11 },
  { teamName: "LogicLancers", problemId: 12 },
  { teamName: "MatrixMates", problemId: 13 },
  { teamName: "NullPointers", problemId: 14 },
  { teamName: "ObsidianOwls", problemId: 15 },
  { teamName: "PawnPushers", problemId: 16 },
  { teamName: "QueenSlayers", problemId: 17 },
  { teamName: "RookRunners", problemId: 18 },
  { teamName: "SilverBishops", problemId: 19 },
  { teamName: "TurboKnights", problemId: 20 }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Problem.deleteMany({});
  await Team.deleteMany({});
  await Event.deleteMany({});

  await Problem.insertMany(problems);
  console.log('✅ Problems seeded');

  await Team.insertMany(teams);
  console.log('✅ Teams seeded');

  await Event.create({ isStarted: false, isEnded: false });
  console.log('✅ Event initialized');

  console.log('\n🎯 TEAM NAMES:');
  teams.forEach(t => console.log(`  - ${t.teamName} → Problem #${t.problemId}`));

  mongoose.disconnect();
  console.log('\n✅ Seed complete!');
}

seed().catch(console.error);
