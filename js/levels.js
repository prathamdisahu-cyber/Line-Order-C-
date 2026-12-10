/**
 * Line Order – C++ Coding Challenge
 * 15 Progressive C++ Levels + 3 Special Modes
 * Combines TWO integrated gameplay mechanics across one unified game:
 *   1. 'arrange'  -> Drag & drop randomly shuffled C++ code blocks into order
 *   2. 'debug'    -> Find & fix intentional C++ errors in an existing program
 *   3. 'combined' -> Arrange shuffled blocks AND find & fix errors in buggy lines
 */
(function (global) {
  'use strict';

  const LEVELS = [
    // ================= BEGINNER: LEVELS 1–5 =================
    {
      id: 1,
      category: 'beginner',
      mechanic: 'arrange',
      difficulty: 1,
      title: 'Hello World',
      topic: 'Your First C++ Program',
      question: 'Arrange the shuffled blocks to print "Hello, World!" on the screen.',
      blocks: [
        { id: 'l1_1', code: '#include <iostream>', indent: 0 },
        { id: 'l1_2', code: 'using namespace std;', indent: 0 },
        { id: 'l1_3', code: 'int main() {', indent: 0 },
        { id: 'l1_4', code: 'cout << "Hello, World!" << endl;', indent: 1 },
        { id: 'l1_5', code: 'return 0;', indent: 1 },
        { id: 'l1_6', code: '}', indent: 0 }
      ],
      correctOrder: ['l1_1', 'l1_2', 'l1_3', 'l1_4', 'l1_5', 'l1_6'],
      expectedOutput: 'Hello, World!',
      hints: [
        'Every C++ program starts at the top with #include <iostream> so we can print text.',
        'Put "using namespace std;" right under #include, then open "int main() {".',
        'Inside main(), print "Hello, World!" first, then finish with "return 0;" and "}".'
      ],
      explanation: {
        definition: 'A "Hello World" program is the traditional first program written when learning a new coding language.',
        simpleExplanation: 'Computers read instructions from top to bottom. First we load the input/output toolkit (#include <iostream>), then we start our main program (int main()), print our message with cout, and end cleanly with return 0;.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello, World!" << endl;\n  return 0;\n}',
        exampleOutput: 'Hello, World!',
        whyItWorks: '#include <iostream> gives C++ the "cout" command. int main() is the starting gate where execution begins, and return 0; tells the computer everything finished without errors.'
      }
    },
    {
      id: 2,
      category: 'beginner',
      mechanic: 'debug',
      difficulty: 1,
      title: 'Understanding Header Files',
      topic: 'Find & Fix: Header Files',
      question: 'FIND & FIX THE ERROR: Line 1 has a misspelled header file! Click ✏️ Edit on the broken line to fix it.',
      blocks: [
        { id: 'l2_1', code: '#include <iostrem>', fixedCode: '#include <iostream>', hasBug: true, indent: 0 },
        { id: 'l2_2', code: 'using namespace std;', indent: 0 },
        { id: 'l2_3', code: 'int main() {', indent: 0 },
        { id: 'l2_4', code: 'cout << "Headers unlock cout!" << endl;', indent: 1 },
        { id: 'l2_5', code: 'return 0;', indent: 1 },
        { id: 'l2_6', code: '}', indent: 0 }
      ],
      correctOrder: ['l2_1', 'l2_2', 'l2_3', 'l2_4', 'l2_5', 'l2_6'],
      expectedOutput: 'Headers unlock cout!',
      hints: [
        'Look closely at Line 1: is "iostrem" spelled right?',
        'The standard C++ input-output stream header is spelled "iostream" (with an "a"!).',
        'Click ✏️ Edit on Line 1 and change #include <iostrem> to #include <iostream>.'
      ],
      explanation: {
        definition: 'A Header File (#include <iostream>) is like a toolbox that brings ready-made commands into your C++ program.',
        simpleExplanation: 'Even one missing letter in #include <iostream> stops C++ from finding the Input-Output Stream library. Fixing the spelling unlocks cout!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Headers unlock cout!" << endl;\n  return 0;\n}',
        exampleOutput: 'Headers unlock cout!',
        whyItWorks: '"iostream" stands for Input-Output Stream. Including it accurately at Line 1 lets the rest of the file use cout to display output.'
      }
    },
    {
      id: 3,
      category: 'beginner',
      mechanic: 'arrange',
      difficulty: 1,
      title: 'Main Function',
      topic: 'The int main() Entry Point',
      question: 'Arrange the blocks to build a valid main() function structure that prints "Coding is fun!".',
      blocks: [
        { id: 'l3_1', code: '#include <iostream>', indent: 0 },
        { id: 'l3_2', code: 'using namespace std;', indent: 0 },
        { id: 'l3_3', code: 'int main() {', indent: 0 },
        { id: 'l3_4', code: 'cout << "Coding is fun!" << endl;', indent: 1 },
        { id: 'l3_5', code: 'return 0;', indent: 1 },
        { id: 'l3_6', code: '}', indent: 0 }
      ],
      correctOrder: ['l3_1', 'l3_2', 'l3_3', 'l3_4', 'l3_5', 'l3_6'],
      expectedOutput: 'Coding is fun!',
      hints: [
        'Look for the opening curly brace "{" in int main() { — it starts the body of the program.',
        'Everything the program does must go between "{" and the final "}".',
        'Make sure "}" is the very last line of the program.'
      ],
      explanation: {
        definition: 'int main() is the mandatory starting function of every C++ program.',
        simpleExplanation: 'Every house needs a front door, and int main() is the front door for C++. The curly braces { and } act like walls holding all your instructions inside.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Coding is fun!" << endl;\n  return 0;\n}',
        exampleOutput: 'Coding is fun!',
        whyItWorks: 'When you run a C++ program, the computer immediately looks for int main() and runs each line inside { } in order.'
      }
    },
    {
      id: 4,
      category: 'beginner',
      mechanic: 'debug',
      difficulty: 1,
      title: 'Using cout',
      topic: 'Find & Fix: cout Arrows',
      question: 'FIND & FIX THE ERROR: One cout line uses backwards arrows! Select and edit the wrong line.',
      blocks: [
        { id: 'l4_1', code: '#include <iostream>', indent: 0 },
        { id: 'l4_2', code: 'using namespace std;', indent: 0 },
        { id: 'l4_3', code: 'int main() {', indent: 0 },
        { id: 'l4_4', code: 'cout >> "Name: Alex" << endl;', fixedCode: 'cout << "Name: Alex" << endl;', hasBug: true, indent: 1 },
        { id: 'l4_5', code: 'cout << "Grade: 7" << endl;', indent: 1 },
        { id: 'l4_6', code: 'return 0;', indent: 1 },
        { id: 'l4_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l4_1', 'l4_2', 'l4_3', 'l4_4', 'l4_5', 'l4_6', 'l4_7'],
      expectedOutput: 'Name: Alex\nGrade: 7',
      hints: [
        'Check Line 4 carefully: which direction are the arrows pointing right after cout?',
        'cout always pushes output to the screen using << (pointing left toward cout), never >>!',
        'Click ✏️ Edit on Line 4 and change >> to <<.'
      ],
      explanation: {
        definition: 'cout (Console Output) sends text and numbers to the screen using the << insertion operator.',
        simpleExplanation: 'Notice the arrows << point left toward cout—like pouring words into the screen! Using >> is only for input (cin).',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Name: Alex" << endl;\n  cout << "Grade: 7" << endl;\n  return 0;\n}',
        exampleOutput: 'Name: Alex\nGrade: 7',
        whyItWorks: 'With << on both cout lines, C++ prints "Name: Alex" followed by "Grade: 7" cleanly.'
      }
    },
    {
      id: 5,
      category: 'beginner',
      mechanic: 'combined',
      difficulty: 1,
      title: 'Return Statement',
      topic: 'Arrange + Fix: return 0;',
      question: 'COMBINED CHALLENGE: Arrange the blocks in order AND fix the line missing a semicolon (;).',
      blocks: [
        { id: 'l5_1', code: '#include <iostream>', indent: 0 },
        { id: 'l5_2', code: 'using namespace std;', indent: 0 },
        { id: 'l5_3', code: 'int main() {', indent: 0 },
        { id: 'l5_4', code: 'cout << "Step 1: Running" << endl;', indent: 1 },
        { id: 'l5_5', code: 'cout << "Step 2: Complete!" << endl;', indent: 1 },
        { id: 'l5_6', code: 'return 0', fixedCode: 'return 0;', hasBug: true, indent: 1 },
        { id: 'l5_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l5_1', 'l5_2', 'l5_3', 'l5_4', 'l5_5', 'l5_6', 'l5_7'],
      expectedOutput: 'Step 1: Running\nStep 2: Complete!',
      hints: [
        'First arrange the blocks: #include -> using namespace std; -> int main() { -> Step 1 -> Step 2 -> return 0 -> }.',
        'Look closely at the "return 0" block—it is missing its ending semicolon!',
        'Click ✏️ Edit on "return 0" and change it to "return 0;".'
      ],
      explanation: {
        definition: 'return 0; exits the main() function and reports "0 errors" back to the operating system.',
        simpleExplanation: 'Every normal C++ statement—including return 0;—must end with a semicolon (;) and sit after your print statements.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Step 1: Running" << endl;\n  cout << "Step 2: Complete!" << endl;\n  return 0;\n}',
        exampleOutput: 'Step 1: Running\nStep 2: Complete!',
        whyItWorks: 'Both cout lines run in order, and return 0; (with its semicolon!) cleanly terminates the program.'
      }
    },

    // ================= INTERMEDIATE: LEVELS 6–10 =================
    {
      id: 6,
      category: 'intermediate',
      mechanic: 'debug',
      difficulty: 2,
      title: 'Declaring Variables',
      topic: 'Find & Fix: Data Types',
      question: 'FIND & FIX THE ERROR: An integer variable was given quoted text! Fix the wrong line so score holds the number 95.',
      blocks: [
        { id: 'l6_1', code: '#include <iostream>', indent: 0 },
        { id: 'l6_2', code: 'using namespace std;', indent: 0 },
        { id: 'l6_3', code: 'int main() {', indent: 0 },
        { id: 'l6_4', code: 'int score = "95";', fixedCode: 'int score = 95;', hasBug: true, indent: 1 },
        { id: 'l6_5', code: 'cout << "Score: " << score << endl;', indent: 1 },
        { id: 'l6_6', code: 'return 0;', indent: 1 },
        { id: 'l6_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l6_1', 'l6_2', 'l6_3', 'l6_4', 'l6_5', 'l6_6', 'l6_7'],
      expectedOutput: 'Score: 95',
      hints: [
        'Look at Line 4: "95" has double quotes around it, making it text instead of an integer!',
        'An "int" variable stores whole numbers WITHOUT quotes.',
        'Click ✏️ Edit on Line 4 and change int score = "95"; to int score = 95;.'
      ],
      explanation: {
        definition: 'An integer (int) variable holds whole numbers without quotes, while quotes "..." represent text strings.',
        simpleExplanation: 'Writing "95" inside quotes tells C++ it is text, which cannot be stored in an int box. Removing the quotes stores the real number 95!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int score = 95;\n  cout << "Score: " << score << endl;\n  return 0;\n}',
        exampleOutput: 'Score: 95',
        whyItWorks: 'int score = 95; stores a valid integer, and cout prints "Score: " followed by 95.'
      }
    },
    {
      id: 7,
      category: 'intermediate',
      mechanic: 'arrange',
      difficulty: 2,
      title: 'Addition of Two Numbers',
      topic: 'Arithmetic Addition (+)',
      question: 'Arrange the blocks to create variables a = 12 and b = 8, add them into "sum", and print "Sum = 20".',
      blocks: [
        { id: 'l7_1', code: '#include <iostream>', indent: 0 },
        { id: 'l7_2', code: 'using namespace std;', indent: 0 },
        { id: 'l7_3', code: 'int main() {', indent: 0 },
        { id: 'l7_4', code: 'int a = 12;', indent: 1 },
        { id: 'l7_5', code: 'int b = 8;', indent: 1 },
        { id: 'l7_6', code: 'int sum = a + b;', indent: 1 },
        { id: 'l7_7', code: 'cout << "Sum = " << sum << endl;', indent: 1 },
        { id: 'l7_8', code: 'return 0;', indent: 1 },
        { id: 'l7_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l7_1', 'l7_2', 'l7_3', 'l7_4', 'l7_5', 'l7_6', 'l7_7', 'l7_8', 'l7_9'],
      validOrders: [
        ['l7_1', 'l7_2', 'l7_3', 'l7_4', 'l7_5', 'l7_6', 'l7_7', 'l7_8', 'l7_9'],
        ['l7_1', 'l7_2', 'l7_3', 'l7_5', 'l7_4', 'l7_6', 'l7_7', 'l7_8', 'l7_9']
      ],
      expectedOutput: 'Sum = 20',
      hints: [
        'Declare both "a" and "b" before calculating "int sum = a + b;".',
        'Calculate sum BEFORE printing it with cout.',
        'End inside main() with return 0; and closing }.'
      ],
      explanation: {
        definition: 'The + operator adds two numbers or variables together and stores the result in a new variable.',
        simpleExplanation: 'C++ works like solving a recipe step-by-step: first get ingredients a (12) and b (8), then mix them into sum (12 + 8 = 20), then serve the answer with cout!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int a = 12;\n  int b = 8;\n  int sum = a + b;\n  cout << "Sum = " << sum << endl;\n  return 0;\n}',
        exampleOutput: 'Sum = 20',
        whyItWorks: 'Both a and b hold integers before a + b runs, so sum accurately receives 20.'
      }
    },
    {
      id: 8,
      category: 'intermediate',
      mechanic: 'debug',
      difficulty: 2,
      title: 'Subtraction Program',
      topic: 'Find & Fix: Missing Semicolon',
      question: 'FIND & FIX THE ERROR: One calculation line is missing its semicolon (;). Find and repair it!',
      blocks: [
        { id: 'l8_1', code: '#include <iostream>', indent: 0 },
        { id: 'l8_2', code: 'using namespace std;', indent: 0 },
        { id: 'l8_3', code: 'int main() {', indent: 0 },
        { id: 'l8_4', code: 'int total = 50;', indent: 1 },
        { id: 'l8_5', code: 'int spent = 15;', indent: 1 },
        { id: 'l8_6', code: 'int diff = total - spent', fixedCode: 'int diff = total - spent;', hasBug: true, indent: 1 },
        { id: 'l8_7', code: 'cout << "Diff = " << diff << endl;', indent: 1 },
        { id: 'l8_8', code: 'return 0;', indent: 1 },
        { id: 'l8_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l8_1', 'l8_2', 'l8_3', 'l8_4', 'l8_5', 'l8_6', 'l8_7', 'l8_8', 'l8_9'],
      expectedOutput: 'Diff = 35',
      hints: [
        'Check the end of every line inside main()—one line stops without a semicolon!',
        'Look at Line 6: "int diff = total - spent".',
        'Click ✏️ Edit on Line 6 and add ";" at the end.'
      ],
      explanation: {
        definition: 'Every variable declaration and arithmetic statement in C++ must end with a semicolon (;).',
        simpleExplanation: 'Just like a period ends an English sentence, a semicolon tells C++ where one calculation finishes and the next begins.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 50;\n  int spent = 15;\n  int diff = total - spent;\n  cout << "Diff = " << diff << endl;\n  return 0;\n}',
        exampleOutput: 'Diff = 35',
        whyItWorks: 'Once Line 6 ends with ";", total - spent computes 35 and cout displays "Diff = 35".'
      }
    },
    {
      id: 9,
      category: 'intermediate',
      mechanic: 'combined',
      difficulty: 2,
      title: 'Multiplication Program',
      topic: 'Arrange + Fix: Multiplication (*)',
      question: 'COMBINED CHALLENGE: Arrange the blocks to calculate rectangle area AND fix the wrong multiplication symbol!',
      blocks: [
        { id: 'l9_1', code: '#include <iostream>', indent: 0 },
        { id: 'l9_2', code: 'using namespace std;', indent: 0 },
        { id: 'l9_3', code: 'int main() {', indent: 0 },
        { id: 'l9_4', code: 'int length = 7;', indent: 1 },
        { id: 'l9_5', code: 'int width = 4;', indent: 1 },
        { id: 'l9_6', code: 'int area = length x width;', fixedCode: 'int area = length * width;', hasBug: true, indent: 1 },
        { id: 'l9_7', code: 'cout << "Area = " << area << endl;', indent: 1 },
        { id: 'l9_8', code: 'return 0;', indent: 1 },
        { id: 'l9_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l9_1', 'l9_2', 'l9_3', 'l9_4', 'l9_5', 'l9_6', 'l9_7', 'l9_8', 'l9_9'],
      validOrders: [
        ['l9_1', 'l9_2', 'l9_3', 'l9_4', 'l9_5', 'l9_6', 'l9_7', 'l9_8', 'l9_9'],
        ['l9_1', 'l9_2', 'l9_3', 'l9_5', 'l9_4', 'l9_6', 'l9_7', 'l9_8', 'l9_9']
      ],
      expectedOutput: 'Area = 28',
      hints: [
        'In C++, multiplication uses the star symbol * (not the letter "x").',
        'Declare length and width first, then calculate area, then print area.',
        'Click ✏️ Edit on "int area = length x width;" and replace "x" with "*".'
      ],
      explanation: {
        definition: 'In C++, the asterisk (*) multiplies two values together.',
        simpleExplanation: 'Because the letter "x" can be a variable name, programmers use * for multiplication. Here, 7 * 4 equals 28!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int length = 7;\n  int width = 4;\n  int area = length * width;\n  cout << "Area = " << area << endl;\n  return 0;\n}',
        exampleOutput: 'Area = 28',
        whyItWorks: 'length and width are created first, multiplied using *, saved in area, and printed.'
      }
    },
    {
      id: 10,
      category: 'intermediate',
      mechanic: 'arrange',
      difficulty: 2,
      title: 'Division Program',
      topic: 'Integer Division (/)',
      question: 'Arrange the blocks to share 24 candies equally among 6 friends and print "Each gets: 4".',
      blocks: [
        { id: 'l10_1', code: '#include <iostream>', indent: 0 },
        { id: 'l10_2', code: 'using namespace std;', indent: 0 },
        { id: 'l10_3', code: 'int main() {', indent: 0 },
        { id: 'l10_4', code: 'int candies = 24;', indent: 1 },
        { id: 'l10_5', code: 'int friends = 6;', indent: 1 },
        { id: 'l10_6', code: 'int share = candies / friends;', indent: 1 },
        { id: 'l10_7', code: 'cout << "Each gets: " << share << endl;', indent: 1 },
        { id: 'l10_8', code: 'return 0;', indent: 1 },
        { id: 'l10_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l10_1', 'l10_2', 'l10_3', 'l10_4', 'l10_5', 'l10_6', 'l10_7', 'l10_8', 'l10_9'],
      validOrders: [
        ['l10_1', 'l10_2', 'l10_3', 'l10_4', 'l10_5', 'l10_6', 'l10_7', 'l10_8', 'l10_9'],
        ['l10_1', 'l10_2', 'l10_3', 'l10_5', 'l10_4', 'l10_6', 'l10_7', 'l10_8', 'l10_9']
      ],
      expectedOutput: 'Each gets: 4',
      hints: [
        'Use the forward slash "/" to divide in C++.',
        'Declare candies = 24 and friends = 6 before dividing.',
        'Print "Each gets: " << share before return 0;.'
      ],
      explanation: {
        definition: 'The forward slash (/) performs division between numbers or variables in C++.',
        simpleExplanation: 'When you divide two int values like 24 / 6, C++ gives the whole-number answer 4. Just remember: never divide by zero!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int candies = 24;\n  int friends = 6;\n  int share = candies / friends;\n  cout << "Each gets: " << share << endl;\n  return 0;\n}',
        exampleOutput: 'Each gets: 4',
        whyItWorks: 'candies (24) divided by friends (6) stores 4 in share, and cout displays "Each gets: 4".'
      }
    },

    // ================= ADVANCED: LEVELS 11–15 =================
    {
      id: 11,
      category: 'advanced',
      mechanic: 'debug',
      difficulty: 3,
      title: 'If-Else Statement',
      topic: 'Find & Fix: if Condition Syntax',
      question: 'FIND & FIX THE ERROR: The if condition is missing its round parentheses ( )! Find and repair that line.',
      blocks: [
        { id: 'l11_1', code: '#include <iostream>', indent: 0 },
        { id: 'l11_2', code: 'using namespace std;', indent: 0 },
        { id: 'l11_3', code: 'int main() {', indent: 0 },
        { id: 'l11_4', code: 'int marks = 85;', indent: 1 },
        { id: 'l11_5', code: 'if marks >= 50 {', fixedCode: 'if (marks >= 50) {', hasBug: true, indent: 1 },
        { id: 'l11_6', code: 'cout << "Pass!" << endl;', indent: 2 },
        { id: 'l11_7', code: '} else {', indent: 1 },
        { id: 'l11_8', code: 'cout << "Try Again" << endl;', indent: 2 },
        { id: 'l11_9', code: '}', indent: 1 },
        { id: 'l11_10', code: 'return 0;', indent: 1 },
        { id: 'l11_11', code: '}', indent: 0 }
      ],
      correctOrder: ['l11_1', 'l11_2', 'l11_3', 'l11_4', 'l11_5', 'l11_6', 'l11_7', 'l11_8', 'l11_9', 'l11_10', 'l11_11'],
      expectedOutput: 'Pass!',
      hints: [
        'Look at Line 5: "if marks >= 50 {".',
        'In C++, every condition after "if" MUST be wrapped inside round parentheses ( ... ).',
        'Click ✏️ Edit on Line 5 and change it to: if (marks >= 50) {'
      ],
      explanation: {
        definition: 'An if-else statement lets a program choose between two paths depending on whether a condition inside ( ) is true or false.',
        simpleExplanation: 'C++ always requires parentheses around the test in an if statement. Once you wrap marks >= 50 inside ( ), it evaluates to true and prints "Pass!".',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int marks = 85;\n  if (marks >= 50) {\n    cout << "Pass!" << endl;\n  } else {\n    cout << "Try Again" << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Pass!',
        whyItWorks: 'if (marks >= 50) evaluates to true, executing only the Pass! statement inside its curly braces.'
      }
    },
    {
      id: 12,
      category: 'advanced',
      mechanic: 'combined',
      difficulty: 3,
      title: 'Even and Odd Numbers',
      topic: 'Arrange + Fix: Modulo & ==',
      question: 'COMBINED CHALLENGE: Arrange the Even/Odd blocks AND fix the comparison operator (= vs ==) inside the if condition!',
      blocks: [
        { id: 'l12_1', code: '#include <iostream>', indent: 0 },
        { id: 'l12_2', code: 'using namespace std;', indent: 0 },
        { id: 'l12_3', code: 'int main() {', indent: 0 },
        { id: 'l12_4', code: 'int num = 14;', indent: 1 },
        { id: 'l12_5', code: 'if (num % 2 = 0) {', fixedCode: 'if (num % 2 == 0) {', hasBug: true, indent: 1 },
        { id: 'l12_6', code: 'cout << "14 is Even" << endl;', indent: 2 },
        { id: 'l12_7', code: '} else {', indent: 1 },
        { id: 'l12_8', code: 'cout << "14 is Odd" << endl;', indent: 2 },
        { id: 'l12_9', code: '}', indent: 1 },
        { id: 'l12_10', code: 'return 0;', indent: 1 },
        { id: 'l12_11', code: '}', indent: 0 }
      ],
      correctOrder: ['l12_1', 'l12_2', 'l12_3', 'l12_4', 'l12_5', 'l12_6', 'l12_7', 'l12_8', 'l12_9', 'l12_10', 'l12_11'],
      expectedOutput: '14 is Even',
      hints: [
        'Declare int num = 14; before the if-else block, with Even inside if and Odd inside else.',
        'Look closely at "if (num % 2 = 0) {" — single = assigns, while comparing needs TWO equals signs!',
        'Click ✏️ Edit on that block and change "=" to "==" -> if (num % 2 == 0) {'
      ],
      explanation: {
        definition: 'The modulo operator (%) returns the remainder, and == compares two values for equality.',
        simpleExplanation: 'When 14 is divided by 2, the remainder is 0. Remember: use single = to store values, and double == to compare inside if!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int num = 14;\n  if (num % 2 == 0) {\n    cout << "14 is Even" << endl;\n  } else {\n    cout << "14 is Odd" << endl;\n  }\n  return 0;\n}',
        exampleOutput: '14 is Even',
        whyItWorks: 'Because 14 % 2 == 0 is true, the if branch runs and prints "14 is Even".'
      }
    },
    {
      id: 13,
      category: 'advanced',
      mechanic: 'debug',
      difficulty: 3,
      title: 'For Loop',
      topic: 'Find & Fix: Loop Syntax',
      question: 'FIND & FIX THE ERROR: The for loop uses commas instead of semicolons! Fix the loop header on Line 4.',
      blocks: [
        { id: 'l13_1', code: '#include <iostream>', indent: 0 },
        { id: 'l13_2', code: 'using namespace std;', indent: 0 },
        { id: 'l13_3', code: 'int main() {', indent: 0 },
        { id: 'l13_4', code: 'for (int i = 1, i <= 3, i++) {', fixedCode: 'for (int i = 1; i <= 3; i++) {', hasBug: true, indent: 1 },
        { id: 'l13_5', code: 'cout << "Count: " << i << endl;', indent: 2 },
        { id: 'l13_6', code: '}', indent: 1 },
        { id: 'l13_7', code: 'return 0;', indent: 1 },
        { id: 'l13_8', code: '}', indent: 0 }
      ],
      correctOrder: ['l13_1', 'l13_2', 'l13_3', 'l13_4', 'l13_5', 'l13_6', 'l13_7', 'l13_8'],
      expectedOutput: 'Count: 1\nCount: 2\nCount: 3',
      hints: [
        'Inspect Line 4 inside for (...): how are the 3 parts separated?',
        'C++ for loops MUST separate start; condition; step using semicolons (;), never commas (,).',
        'Click ✏️ Edit on Line 4 and replace the commas with semicolons: for (int i = 1; i <= 3; i++) {'
      ],
      explanation: {
        definition: 'A for loop repeats a block of code a set number of times using three semicolon-separated parts: start; condition; update.',
        simpleExplanation: 'for (int i = 1; i <= 3; i++) means: start i at 1, keep going while i is 3 or less, and add 1 each round—always separated by semicolons (;).',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    cout << "Count: " << i << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Count: 1\nCount: 2\nCount: 3',
        whyItWorks: 'With semicolons separating its three parts, the loop runs with i = 1, 2, and 3.'
      }
    },
    {
      id: 14,
      category: 'advanced',
      mechanic: 'arrange',
      difficulty: 3,
      title: 'Multiplication Table',
      topic: 'Loops + Multiplication',
      question: 'Arrange the blocks to print the 5 times table from 1 to 3 using a variable and a for loop.',
      blocks: [
        { id: 'l14_1', code: '#include <iostream>', indent: 0 },
        { id: 'l14_2', code: 'using namespace std;', indent: 0 },
        { id: 'l14_3', code: 'int main() {', indent: 0 },
        { id: 'l14_4', code: 'int n = 5;', indent: 1 },
        { id: 'l14_5', code: 'for (int i = 1; i <= 3; i++) {', indent: 1 },
        { id: 'l14_6', code: 'cout << n << " x " << i << " = " << (n * i) << endl;', indent: 2 },
        { id: 'l14_7', code: '}', indent: 1 },
        { id: 'l14_8', code: 'return 0;', indent: 1 },
        { id: 'l14_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l14_1', 'l14_2', 'l14_3', 'l14_4', 'l14_5', 'l14_6', 'l14_7', 'l14_8', 'l14_9'],
      expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15',
      hints: [
        'Declare "int n = 5;" BEFORE the for loop starts.',
        'Inside the loop, multiply n * i on each step.',
        'Close the loop "}" before "return 0;".'
      ],
      explanation: {
        definition: 'Combining variables with a for loop lets you generate multiplication tables automatically in just a few lines.',
        simpleExplanation: 'n stays 5, while i changes from 1 to 2 to 3. On each turn, C++ calculates n * i and prints the whole equation!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int n = 5;\n  for (int i = 1; i <= 3; i++) {\n    cout << n << " x " << i << " = " << (n * i) << endl;\n  }\n  return 0;\n}',
        exampleOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15',
        whyItWorks: 'n is declared before the loop so it stays 5 throughout, while the loop updates i each iteration.'
      }
    },
    {
      id: 15,
      category: 'advanced',
      mechanic: 'combined',
      difficulty: 3,
      title: 'Complete C++ Program Challenge',
      topic: 'Arrange + Fix: Full Mastery',
      question: 'FINAL COMBINED CHALLENGE: Arrange all 12 blocks in order AND fix the 2 bugs ("int total = 0" missing ; and "if (total = 10) {" using = instead of ==)!',
      blocks: [
        { id: 'l15_1', code: '#include <iostream>', indent: 0 },
        { id: 'l15_2', code: 'using namespace std;', indent: 0 },
        { id: 'l15_3', code: 'int main() {', indent: 0 },
        { id: 'l15_4', code: 'int total = 0', fixedCode: 'int total = 0;', hasBug: true, indent: 1 },
        { id: 'l15_5', code: 'for (int i = 1; i <= 4; i++) {', indent: 1 },
        { id: 'l15_6', code: 'total = total + i;', indent: 2 },
        { id: 'l15_7', code: '}', indent: 1 },
        { id: 'l15_8', code: 'if (total = 10) {', fixedCode: 'if (total == 10) {', hasBug: true, indent: 1 },
        { id: 'l15_9', code: 'cout << "Target Met: " << total << endl;', indent: 2 },
        { id: 'l15_10', code: '}', indent: 1 },
        { id: 'l15_11', code: 'return 0;', indent: 1 },
        { id: 'l15_12', code: '}', indent: 0 }
      ],
      correctOrder: ['l15_1', 'l15_2', 'l15_3', 'l15_4', 'l15_5', 'l15_6', 'l15_7', 'l15_8', 'l15_9', 'l15_10', 'l15_11', 'l15_12'],
      expectedOutput: 'Target Met: 10',
      hints: [
        'Initialize "int total = 0;" BEFORE the for loop—and remember to add its missing semicolon ";"! ',
        'Close the for loop "}" BEFORE checking the if condition.',
        'Fix "if (total = 10) {" to "if (total == 10) {" so it compares instead of assigning!'
      ],
      explanation: {
        definition: 'A complete C++ program combines headers, variables, loops, conditionals, and clean syntax into one logical workflow.',
        simpleExplanation: 'First total starts at 0. The loop adds 1 + 2 + 3 + 4 = 10. Next, if (total == 10) checks equality cleanly and prints "Target Met: 10"!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 0;\n  for (int i = 1; i <= 4; i++) {\n    total = total + i;\n  }\n  if (total == 10) {\n    cout << "Target Met: " << total << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Target Met: 10',
        whyItWorks: 'Both syntax bugs are repaired and every section executes in exact logical order.'
      }
    }
  ];

  // ================= SPECIAL GAME MODES =================
  const SPECIAL_MODES = {
    time: {
      id: 'time_1',
      mode: 'time',
      mechanic: 'arrange',
      timeLimit: 60,
      title: 'TIME CHALLENGE: Speed Coder',
      topic: 'Timed C++ Assembly (60s)',
      question: 'Finish within 60s for a Speed Bonus (or take unlimited time)! Arrange this program to print "Result = 18".',
      blocks: [
        { id: 'tc_1', code: '#include <iostream>', indent: 0 },
        { id: 'tc_2', code: 'using namespace std;', indent: 0 },
        { id: 'tc_3', code: 'int main() {', indent: 0 },
        { id: 'tc_4', code: 'int x = 6;', indent: 1 },
        { id: 'tc_5', code: 'int y = 3;', indent: 1 },
        { id: 'tc_6', code: 'int result = x * y;', indent: 1 },
        { id: 'tc_7', code: 'cout << "Result = " << result << endl;', indent: 1 },
        { id: 'tc_8', code: 'return 0;', indent: 1 },
        { id: 'tc_9', code: '}', indent: 0 }
      ],
      correctOrder: ['tc_1', 'tc_2', 'tc_3', 'tc_4', 'tc_5', 'tc_6', 'tc_7', 'tc_8', 'tc_9'],
      validOrders: [
        ['tc_1', 'tc_2', 'tc_3', 'tc_4', 'tc_5', 'tc_6', 'tc_7', 'tc_8', 'tc_9'],
        ['tc_1', 'tc_2', 'tc_3', 'tc_5', 'tc_4', 'tc_6', 'tc_7', 'tc_8', 'tc_9']
      ],
      expectedOutput: 'Result = 18',
      hints: [
        'Headers and main() go first: #include, using namespace std;, int main() {.',
        'Declare x and y before calculating result = x * y;.',
        'Print result before return 0;!'
      ],
      explanation: {
        definition: 'Speed Coding tests how quickly you recognize C++ structure under pressure.',
        simpleExplanation: 'C++ always follows the same clean pattern: Headers -> main() -> Variables -> Math -> Output -> return 0;!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int x = 6;\n  int y = 3;\n  int result = x * y;\n  cout << "Result = " << result << endl;\n  return 0;\n}',
        exampleOutput: 'Result = 18',
        whyItWorks: 'Variables x and y are initialized first, multiplied into result, printed, and exited cleanly.'
      }
    },

    broken: {
      id: 'broken_1',
      mode: 'broken',
      mechanic: 'combined',
      title: 'BROKEN CODE MISSION: Fix the Buggy Program',
      topic: 'Debugging Order + Syntax',
      question: 'ALERT! This program is scrambled AND has a buggy cout line! Swap blocks into order AND fix >> to << so it prints "Level Up: 25".',
      initialBrokenOrder: ['bk_3', 'bk_1', 'bk_5', 'bk_6', 'bk_4', 'bk_2', 'bk_7'],
      blocks: [
        { id: 'bk_1', code: '#include <iostream>', indent: 0 },
        { id: 'bk_2', code: 'using namespace std;', indent: 0 },
        { id: 'bk_3', code: 'int main() {', indent: 0 },
        { id: 'bk_4', code: 'int points = 25;', indent: 1 },
        { id: 'bk_5', code: 'cout >> "Level Up: " << points << endl;', fixedCode: 'cout << "Level Up: " << points << endl;', hasBug: true, indent: 1 },
        { id: 'bk_6', code: 'return 0;', indent: 1 },
        { id: 'bk_7', code: '}', indent: 0 }
      ],
      correctOrder: ['bk_1', 'bk_2', 'bk_3', 'bk_4', 'bk_5', 'bk_6', 'bk_7'],
      expectedOutput: 'Level Up: 25',
      hints: [
        'Move #include <iostream> and using namespace std; back to the top, and put return 0; right above }.',
        'Check the cout line: it has backwards arrows "cout >>"! Click ✏️ Edit and fix it to "cout <<".',
        'Correct order: #include -> using namespace -> main() { -> int points -> cout << -> return 0; -> }.'
      ],
      explanation: {
        definition: 'Debugging means finding and fixing both order mistakes and syntax mistakes ("bugs") in existing code.',
        simpleExplanation: 'Moving headers to the top, placing return 0; last, and fixing cout >> to cout << repairs the entire program!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int points = 25;\n  cout << "Level Up: " << points << endl;\n  return 0;\n}',
        exampleOutput: 'Level Up: 25',
        whyItWorks: 'Headers load first, main() opens, points is declared before cout << uses it, and return 0; runs last.'
      }
    },

    boss: {
      id: 'boss_1',
      mode: 'boss',
      mechanic: 'combined',
      title: 'BOSS LEVEL: Grand C++ Arena',
      topic: 'Full Multi-Concept C++ Challenge',
      question: 'FINAL BOSS! Arrange all 15 blocks AND fix the buggy line ("int bonus = 2" missing semicolon) to defeat the Boss!',
      blocks: [
        { id: 'bs_1', code: '#include <iostream>', indent: 0 },
        { id: 'bs_2', code: 'using namespace std;', indent: 0 },
        { id: 'bs_3', code: 'int main() {', indent: 0 },
        { id: 'bs_4', code: 'int bonus = 2', fixedCode: 'int bonus = 2;', hasBug: true, indent: 1 },
        { id: 'bs_5', code: 'int power = 0;', indent: 1 },
        { id: 'bs_6', code: 'for (int i = 1; i <= 3; i++) {', indent: 1 },
        { id: 'bs_7', code: 'power = power + (i * bonus);', indent: 2 },
        { id: 'bs_8', code: '}', indent: 1 },
        { id: 'bs_9', code: 'if (power >= 12) {', indent: 1 },
        { id: 'bs_10', code: 'cout << "Boss Defeated! Power: " << power << endl;', indent: 2 },
        { id: 'bs_11', code: '} else {', indent: 1 },
        { id: 'bs_12', code: 'cout << "Keep Training!" << endl;', indent: 2 },
        { id: 'bs_13', code: '}', indent: 1 },
        { id: 'bs_14', code: 'return 0;', indent: 1 },
        { id: 'bs_15', code: '}', indent: 0 }
      ],
      correctOrder: [
        'bs_1', 'bs_2', 'bs_3', 'bs_4', 'bs_5',
        'bs_6', 'bs_7', 'bs_8', 'bs_9', 'bs_10',
        'bs_11', 'bs_12', 'bs_13', 'bs_14', 'bs_15'
      ],
      validOrders: [
        ['bs_1', 'bs_2', 'bs_3', 'bs_4', 'bs_5', 'bs_6', 'bs_7', 'bs_8', 'bs_9', 'bs_10', 'bs_11', 'bs_12', 'bs_13', 'bs_14', 'bs_15'],
        ['bs_1', 'bs_2', 'bs_3', 'bs_5', 'bs_4', 'bs_6', 'bs_7', 'bs_8', 'bs_9', 'bs_10', 'bs_11', 'bs_12', 'bs_13', 'bs_14', 'bs_15']
      ],
      expectedOutput: 'Boss Defeated! Power: 12',
      hints: [
        'Start with headers, main(), and both variables—remember to add the semicolon ";" to "int bonus = 2"!',
        'Next comes the for loop (i from 1 to 3) adding i * bonus into power, then close the loop with }.',
        'Finally check if (power >= 12) { ... } else { ... } before return 0; and the final }!'
      ],
      explanation: {
        definition: 'This Boss Program combines variables, arithmetic, a for loop, an if-else decision, and bug fixing into one real C++ application.',
        simpleExplanation: 'During the 3 loop rounds, power adds (1*2) + (2*2) + (3*2) = 12. Fixing the missing semicolon on bonus lets the program compile and declare "Boss Defeated! Power: 12"!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int bonus = 2;\n  int power = 0;\n  for (int i = 1; i <= 3; i++) {\n    power = power + (i * bonus);\n  }\n  if (power >= 12) {\n    cout << "Boss Defeated! Power: " << power << endl;\n  } else {\n    cout << "Keep Training!" << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Boss Defeated! Power: 12',
        whyItWorks: 'Headers, fixed variables, loop accumulation, conditional branching, output, and return 0 work together cleanly.'
      }
    }
  };

  /**
   * Explains any C++ statement in simple Class 6-8 English for the Learning Card.
   * @param {string} rawCode
   * @returns {string}
   */
  function explainCppStatement(rawCode) {
    const code = (rawCode || '').trim();
    if (code.startsWith('#include <iostream>')) {
      return 'Loads the iostream library so your program can display output with cout.';
    }
    if (code.startsWith('using namespace std;')) {
      return 'Lets you write cout and endl directly without typing std:: every time.';
    }
    if (code.startsWith('int main()')) {
      return 'Starts the main() function—the entry gate where every C++ program begins.';
    }
    if (code === 'return 0;') {
      return 'Ends main() cleanly and tells the computer the program finished with zero errors.';
    }
    if (code === '} else {') {
      return 'Closes the "if" branch and opens the "else" branch for when the condition is false.';
    }
    if (code === '}') {
      return 'Closes the current curly-brace block (such as a loop, if-else, or main()).';
    }
    if (code.startsWith('for')) {
      return 'Starts a for-loop that repeats its inner code automatically using a counter variable.';
    }
    if (code.startsWith('if')) {
      return 'Checks a condition inside ( )—if it is true, C++ runs the code inside these braces.';
    }
    if (code.startsWith('int ')) {
      return 'Declares an integer (whole-number) variable and stores a starting or calculated value in it.';
    }
    if (code.startsWith('cout')) {
      return 'Prints the message or variable value to the screen and moves to a new line with endl.';
    }
    if (code.includes('=')) {
      return 'Updates an existing variable with a new calculated value.';
    }
    return 'Executes a C++ instruction in top-to-bottom order.';
  }

  global.GAME_LEVELS = LEVELS;
  global.SPECIAL_MODES = SPECIAL_MODES;
  global.explainCppStatement = explainCppStatement;
})(window);
