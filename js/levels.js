/**
 * Line Order – C++ Coding Challenge
 * 15 Progressive C++ Levels + 3 Special Game Modes
 * Tailored for Class 6–8 students with accurate C++ syntax & easy explanations
 */
(function (global) {
  'use strict';

  const LEVELS = [
    // ================= BEGINNER: LEVELS 1–5 =================
    {
      id: 1,
      category: 'beginner',
      difficulty: 1,
      title: 'Hello World',
      topic: 'Your First C++ Program',
      question: 'Arrange the blocks to print "Hello, World!" on the screen.',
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
      difficulty: 1,
      title: 'Understanding Header Files',
      topic: 'Header Files & Namespaces',
      question: 'Put the header file, namespace, and welcome message in the right C++ order.',
      blocks: [
        { id: 'l2_1', code: '#include <iostream>', indent: 0 },
        { id: 'l2_2', code: 'using namespace std;', indent: 0 },
        { id: 'l2_3', code: 'int main() {', indent: 0 },
        { id: 'l2_4', code: 'cout << "Headers unlock cout!" << endl;', indent: 1 },
        { id: 'l2_5', code: 'return 0;', indent: 1 },
        { id: 'l2_6', code: '}', indent: 0 }
      ],
      correctOrder: ['l2_1', 'l2_2', 'l2_3', 'l2_4', 'l2_5', 'l2_6'],
      expectedOutput: 'Headers unlock cout!',
      hints: [
        'Header files always begin with # and sit at the very top of your file.',
        '"using namespace std;" comes right after #include <iostream> so you do not have to write std::cout.',
        'Never put cout outside of int main() { ... }!'
      ],
      explanation: {
        definition: 'A Header File (#include <iostream>) is like a toolbox that brings ready-made commands into your C++ program.',
        simpleExplanation: 'Think of #include <iostream> as opening a backpack before class. Without it, C++ does not know what "cout" or "endl" means!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Headers unlock cout!" << endl;\n  return 0;\n}',
        exampleOutput: 'Headers unlock cout!',
        whyItWorks: '"iostream" stands for Input-Output Stream. Including it at Line 1 lets the rest of the file use cout to display output.'
      }
    },
    {
      id: 3,
      category: 'beginner',
      difficulty: 1,
      title: 'Main Function',
      topic: 'The int main() Entry Point',
      question: 'Build a valid main() function structure that prints "Coding is fun!".',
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
      difficulty: 1,
      title: 'Using cout',
      topic: 'Printing Multiple Lines with cout',
      question: 'Arrange the blocks to print "Name: Alex" followed by "Grade: 7".',
      blocks: [
        { id: 'l4_1', code: '#include <iostream>', indent: 0 },
        { id: 'l4_2', code: 'using namespace std;', indent: 0 },
        { id: 'l4_3', code: 'int main() {', indent: 0 },
        { id: 'l4_4', code: 'cout << "Name: Alex" << endl;', indent: 1 },
        { id: 'l4_5', code: 'cout << "Grade: 7" << endl;', indent: 1 },
        { id: 'l4_6', code: 'return 0;', indent: 1 },
        { id: 'l4_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l4_1', 'l4_2', 'l4_3', 'l4_4', 'l4_5', 'l4_6', 'l4_7'],
      expectedOutput: 'Name: Alex\nGrade: 7',
      hints: [
        'Start with #include <iostream>, using namespace std;, and int main() {.',
        'The question asks for "Name: Alex" FIRST, then "Grade: 7" SECOND.',
        'endl moves the cursor to a new line after each output.'
      ],
      explanation: {
        definition: 'cout (Console Output) sends text and numbers to the screen using the << operator.',
        simpleExplanation: 'Notice the arrows << point left toward cout—like pouring words into the screen! Adding endl at the end presses the Enter key so the next message starts on a fresh line.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Name: Alex" << endl;\n  cout << "Grade: 7" << endl;\n  return 0;\n}',
        exampleOutput: 'Name: Alex\nGrade: 7',
        whyItWorks: 'C++ runs lines top-to-bottom, so putting Name before Grade prints them in that exact order on separate lines.'
      }
    },
    {
      id: 5,
      category: 'beginner',
      difficulty: 1,
      title: 'Return Statement',
      topic: 'Ending a Program with return 0;',
      question: 'Fix the program flow so the message prints BEFORE return 0; exits!',
      blocks: [
        { id: 'l5_1', code: '#include <iostream>', indent: 0 },
        { id: 'l5_2', code: 'using namespace std;', indent: 0 },
        { id: 'l5_3', code: 'int main() {', indent: 0 },
        { id: 'l5_4', code: 'cout << "Step 1: Running" << endl;', indent: 1 },
        { id: 'l5_5', code: 'cout << "Step 2: Complete!" << endl;', indent: 1 },
        { id: 'l5_6', code: 'return 0;', indent: 1 },
        { id: 'l5_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l5_1', 'l5_2', 'l5_3', 'l5_4', 'l5_5', 'l5_6', 'l5_7'],
      expectedOutput: 'Step 1: Running\nStep 2: Complete!',
      hints: [
        'return 0; immediately stops main()! Any cout placed AFTER return 0; will never run.',
        'Print "Step 1: Running" before "Step 2: Complete!".',
        'Put return 0; right before the closing brace }.'
      ],
      explanation: {
        definition: 'return 0; exits the main() function and reports "0 errors" back to the operating system.',
        simpleExplanation: 'Imagine return 0; as saying "Mission accomplished, turn off the lights!" Always put it at the end of main(), never before your print statements.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Step 1: Running" << endl;\n  cout << "Step 2: Complete!" << endl;\n  return 0;\n}',
        exampleOutput: 'Step 1: Running\nStep 2: Complete!',
        whyItWorks: 'Both cout lines execute in order, and then return 0; cleanly terminates the program.'
      }
    },

    // ================= INTERMEDIATE: LEVELS 6–10 =================
    {
      id: 6,
      category: 'intermediate',
      difficulty: 2,
      title: 'Declaring Variables',
      topic: 'Variables & Data Types (int)',
      question: 'Declare an integer variable "score" with value 95, then print "Score: 95".',
      blocks: [
        { id: 'l6_1', code: '#include <iostream>', indent: 0 },
        { id: 'l6_2', code: 'using namespace std;', indent: 0 },
        { id: 'l6_3', code: 'int main() {', indent: 0 },
        { id: 'l6_4', code: 'int score = 95;', indent: 1 },
        { id: 'l6_5', code: 'cout << "Score: " << score << endl;', indent: 1 },
        { id: 'l6_6', code: 'return 0;', indent: 1 },
        { id: 'l6_7', code: '}', indent: 0 }
      ],
      correctOrder: ['l6_1', 'l6_2', 'l6_3', 'l6_4', 'l6_5', 'l6_6', 'l6_7'],
      expectedOutput: 'Score: 95',
      hints: [
        'You must create (declare) a variable BEFORE you can print it with cout!',
        'Place "int score = 95;" right after "int main() {".',
        'Then print it using: cout << "Score: " << score << endl;'
      ],
      explanation: {
        definition: 'A variable is a labeled storage box in memory that holds data, like an integer (int).',
        simpleExplanation: 'Writing "int score = 95;" creates a box named "score" and puts the whole number 95 inside it. Once the box exists, cout can open it and display 95!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int score = 95;\n  cout << "Score: " << score << endl;\n  return 0;\n}',
        exampleOutput: 'Score: 95',
        whyItWorks: 'Because score is declared before cout uses it, C++ knows score equals 95 and joins "Score: " with 95.'
      }
    },
    {
      id: 7,
      category: 'intermediate',
      difficulty: 2,
      title: 'Addition of Two Numbers',
      topic: 'Arithmetic Addition (+)',
      question: 'Create variables a = 12 and b = 8, add them into "sum", and print "Sum = 20".',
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
      difficulty: 2,
      title: 'Subtraction Program',
      topic: 'Arithmetic Subtraction (-)',
      question: 'Subtract 15 from 50 using variables and print "Diff = 35".',
      blocks: [
        { id: 'l8_1', code: '#include <iostream>', indent: 0 },
        { id: 'l8_2', code: 'using namespace std;', indent: 0 },
        { id: 'l8_3', code: 'int main() {', indent: 0 },
        { id: 'l8_4', code: 'int total = 50;', indent: 1 },
        { id: 'l8_5', code: 'int spent = 15;', indent: 1 },
        { id: 'l8_6', code: 'int diff = total - spent;', indent: 1 },
        { id: 'l8_7', code: 'cout << "Diff = " << diff << endl;', indent: 1 },
        { id: 'l8_8', code: 'return 0;', indent: 1 },
        { id: 'l8_9', code: '}', indent: 0 }
      ],
      correctOrder: ['l8_1', 'l8_2', 'l8_3', 'l8_4', 'l8_5', 'l8_6', 'l8_7', 'l8_8', 'l8_9'],
      validOrders: [
        ['l8_1', 'l8_2', 'l8_3', 'l8_4', 'l8_5', 'l8_6', 'l8_7', 'l8_8', 'l8_9'],
        ['l8_1', 'l8_2', 'l8_3', 'l8_5', 'l8_4', 'l8_6', 'l8_7', 'l8_8', 'l8_9']
      ],
      expectedOutput: 'Diff = 35',
      hints: [
        'Define "total" (50) and "spent" (15) first.',
        'Then compute "int diff = total - spent;".',
        'Print "Diff = " << diff after computing diff.'
      ],
      explanation: {
        definition: 'The - operator subtracts the right value from the left value.',
        simpleExplanation: 'Just like money in a wallet: you start with total = 50, subtract spent = 15, and store the remaining 35 inside diff.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 50;\n  int spent = 15;\n  int diff = total - spent;\n  cout << "Diff = " << diff << endl;\n  return 0;\n}',
        exampleOutput: 'Diff = 35',
        whyItWorks: 'total - spent evaluates 50 - 15 = 35 and saves it into diff before cout displays it.'
      }
    },
    {
      id: 9,
      category: 'intermediate',
      difficulty: 2,
      title: 'Multiplication Program',
      topic: 'Arithmetic Multiplication (*)',
      question: 'Calculate the area of a rectangle (length = 7, width = 4) and print "Area = 28".',
      blocks: [
        { id: 'l9_1', code: '#include <iostream>', indent: 0 },
        { id: 'l9_2', code: 'using namespace std;', indent: 0 },
        { id: 'l9_3', code: 'int main() {', indent: 0 },
        { id: 'l9_4', code: 'int length = 7;', indent: 1 },
        { id: 'l9_5', code: 'int width = 4;', indent: 1 },
        { id: 'l9_6', code: 'int area = length * width;', indent: 1 },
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
        'In C++, multiplication uses the star symbol * (not "x").',
        'Declare length and width before writing "int area = length * width;".',
        'Output area right before return 0;.'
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
      difficulty: 2,
      title: 'Division Program',
      topic: 'Integer Division (/)',
      question: 'Share 24 candies equally among 6 friends and print "Each gets: 4".',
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
      difficulty: 3,
      title: 'If-Else Statement',
      topic: 'Conditional Decisions (if / else)',
      question: 'Check if marks (85) >= 50. If true print "Pass!", otherwise print "Try Again".',
      blocks: [
        { id: 'l11_1', code: '#include <iostream>', indent: 0 },
        { id: 'l11_2', code: 'using namespace std;', indent: 0 },
        { id: 'l11_3', code: 'int main() {', indent: 0 },
        { id: 'l11_4', code: 'int marks = 85;', indent: 1 },
        { id: 'l11_5', code: 'if (marks >= 50) {', indent: 1 },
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
        'Declare "int marks = 85;" BEFORE the "if (marks >= 50) {" check.',
        'Put "Pass!" inside the if block, then "} else {", then "Try Again".',
        'Watch the two closing braces at the bottom: one closes else, and the final one closes main()!'
      ],
      explanation: {
        definition: 'An if-else statement lets a program choose between two paths depending on whether a condition is true or false.',
        simpleExplanation: 'Since marks is 85, the test (85 >= 50) is TRUE, so C++ runs the "if" branch ("Pass!") and skips the "else" branch.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int marks = 85;\n  if (marks >= 50) {\n    cout << "Pass!" << endl;\n  } else {\n    cout << "Try Again" << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Pass!',
        whyItWorks: 'if (marks >= 50) evaluates to true, executing only the Pass! statement inside its curly braces.'
      }
    },
    {
      id: 12,
      category: 'advanced',
      difficulty: 3,
      title: 'Even and Odd Numbers',
      topic: 'Modulo Operator (%) & Conditionals',
      question: 'Use modulo (%) to test if num = 14 is Even or Odd and print the result.',
      blocks: [
        { id: 'l12_1', code: '#include <iostream>', indent: 0 },
        { id: 'l12_2', code: 'using namespace std;', indent: 0 },
        { id: 'l12_3', code: 'int main() {', indent: 0 },
        { id: 'l12_4', code: 'int num = 14;', indent: 1 },
        { id: 'l12_5', code: 'if (num % 2 == 0) {', indent: 1 },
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
        'The % operator finds the remainder after division. 14 % 2 leaves remainder 0!',
        'Declare int num = 14; before checking if (num % 2 == 0) {.',
        'Even goes inside the "if" block and Odd goes inside the "else" block.'
      ],
      explanation: {
        definition: 'The modulo operator (%) returns the remainder of a division. Even numbers always have remainder 0 when divided by 2.',
        simpleExplanation: 'When you divide 14 by 2, it splits evenly with 0 left over (14 % 2 == 0). Notice C++ uses == (two equals signs) to compare two values!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int num = 14;\n  if (num % 2 == 0) {\n    cout << "14 is Even" << endl;\n  } else {\n    cout << "14 is Odd" << endl;\n  }\n  return 0;\n}',
        exampleOutput: '14 is Even',
        whyItWorks: 'Because 14 % 2 equals 0, the if condition is true and prints "14 is Even".'
      }
    },
    {
      id: 13,
      category: 'advanced',
      difficulty: 3,
      title: 'For Loop',
      topic: 'Repeating Actions with for Loops',
      question: 'Use a for loop to count from 1 to 3 and print each number.',
      blocks: [
        { id: 'l13_1', code: '#include <iostream>', indent: 0 },
        { id: 'l13_2', code: 'using namespace std;', indent: 0 },
        { id: 'l13_3', code: 'int main() {', indent: 0 },
        { id: 'l13_4', code: 'for (int i = 1; i <= 3; i++) {', indent: 1 },
        { id: 'l13_5', code: 'cout << "Count: " << i << endl;', indent: 2 },
        { id: 'l13_6', code: '}', indent: 1 },
        { id: 'l13_7', code: 'return 0;', indent: 1 },
        { id: 'l13_8', code: '}', indent: 0 }
      ],
      correctOrder: ['l13_1', 'l13_2', 'l13_3', 'l13_4', 'l13_5', 'l13_6', 'l13_7', 'l13_8'],
      expectedOutput: 'Count: 1\nCount: 2\nCount: 3',
      hints: [
        'Start the loop inside main() with "for (int i = 1; i <= 3; i++) {".',
        'The cout statement using "i" must sit INSIDE the for loop braces.',
        'Close the loop with "}" BEFORE writing return 0;.'
      ],
      explanation: {
        definition: 'A for loop repeats a block of code a specific number of times using a counter variable.',
        simpleExplanation: 'for (int i = 1; i <= 3; i++) means: start i at 1, keep going while i is 3 or less, and add 1 to i (i++) after each round!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    cout << "Count: " << i << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Count: 1\nCount: 2\nCount: 3',
        whyItWorks: 'The loop runs with i = 1, then i = 2, then i = 3. When i becomes 4, i <= 3 is false so the loop stops.'
      }
    },
    {
      id: 14,
      category: 'advanced',
      difficulty: 3,
      title: 'Multiplication Table',
      topic: 'Loops + Multiplication',
      question: 'Print the 5 times table from 1 to 3 using a variable and a for loop.',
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
      difficulty: 3,
      title: 'Complete C++ Program Challenge',
      topic: 'Variables + Loop + Conditional Mastery',
      question: 'Combine variables, a loop, and an if-check to find numbers > 2 and print a summary!',
      blocks: [
        { id: 'l15_1', code: '#include <iostream>', indent: 0 },
        { id: 'l15_2', code: 'using namespace std;', indent: 0 },
        { id: 'l15_3', code: 'int main() {', indent: 0 },
        { id: 'l15_4', code: 'int total = 0;', indent: 1 },
        { id: 'l15_5', code: 'for (int i = 1; i <= 4; i++) {', indent: 1 },
        { id: 'l15_6', code: 'total = total + i;', indent: 2 },
        { id: 'l15_7', code: '}', indent: 1 },
        { id: 'l15_8', code: 'if (total >= 10) {', indent: 1 },
        { id: 'l15_9', code: 'cout << "Target Met: " << total << endl;', indent: 2 },
        { id: 'l15_10', code: '}', indent: 1 },
        { id: 'l15_11', code: 'return 0;', indent: 1 },
        { id: 'l15_12', code: '}', indent: 0 }
      ],
      correctOrder: ['l15_1', 'l15_2', 'l15_3', 'l15_4', 'l15_5', 'l15_6', 'l15_7', 'l15_8', 'l15_9', 'l15_10', 'l15_11', 'l15_12'],
      expectedOutput: 'Target Met: 10',
      hints: [
        'Initialize "int total = 0;" BEFORE the for loop so it can add up i = 1, 2, 3, 4.',
        'Close the for loop "}" BEFORE checking "if (total >= 10) {".',
        '1 + 2 + 3 + 4 = 10, so the if-statement prints "Target Met: 10" right before return 0;!'
      ],
      explanation: {
        definition: 'A complete C++ program combines headers, variables, loops, conditionals, and output into one logical workflow.',
        simpleExplanation: 'First, total starts at 0. The loop adds 1 + 2 + 3 + 4 so total becomes 10. Next, the if-check sees 10 >= 10 is true and prints "Target Met: 10"!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 0;\n  for (int i = 1; i <= 4; i++) {\n    total = total + i;\n  }\n  if (total >= 10) {\n    cout << "Target Met: " << total << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Target Met: 10',
        whyItWorks: 'Each section happens in exact logical order: initialize -> accumulate in loop -> check condition -> print -> return 0.'
      }
    }
  ];

  // ================= SPECIAL GAME MODES =================
  const SPECIAL_MODES = {
    time: {
      id: 'time_1',
      mode: 'time',
      timeLimit: 60,
      title: 'TIME CHALLENGE: Speed Coder',
      topic: 'Timed C++ Assembly (60s)',
      question: 'Beat the 60-second clock! Arrange this C++ program that multiplies 6 by 3 and prints "Result = 18".',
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
        simpleExplanation: 'Even with a ticking timer, C++ always follows the same clean pattern: Headers -> main() -> Variables -> Math -> Output -> return 0;!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int x = 6;\n  int y = 3;\n  int result = x * y;\n  cout << "Result = " << result << endl;\n  return 0;\n}',
        exampleOutput: 'Result = 18',
        whyItWorks: 'Variables x and y are initialized first, multiplied into result, printed, and exited cleanly.'
      }
    },

    broken: {
      id: 'broken_1',
      mode: 'broken',
      title: 'BROKEN CODE MISSION: Fix the Buggy Program',
      topic: 'Debugging Broken C++ Order',
      question: 'ALERT! This program is already in the workspace, but the lines are scrambled and broken! Swap and repair the blocks so it prints "Level Up: 25".',
      // Pre-populated broken arrangement in the workspace!
      initialBrokenOrder: ['bk_3', 'bk_1', 'bk_6', 'bk_4', 'bk_2', 'bk_5', 'bk_7', 'bk_8'],
      blocks: [
        { id: 'bk_1', code: '#include <iostream>', indent: 0 },
        { id: 'bk_2', code: 'using namespace std;', indent: 0 },
        { id: 'bk_3', code: 'int main() {', indent: 0 },
        { id: 'bk_4', code: 'int points = 25;', indent: 1 },
        { id: 'bk_5', code: 'cout << "Level Up: " << points << endl;', indent: 1 },
        { id: 'bk_6', code: 'return 0;', indent: 1 },
        { id: 'bk_7', code: '}', indent: 0 }
      ],
      // Note: initialBrokenOrder only uses the 7 block ids cleanly:
      correctOrder: ['bk_1', 'bk_2', 'bk_3', 'bk_4', 'bk_5', 'bk_6', 'bk_7'],
      expectedOutput: 'Level Up: 25',
      hints: [
        'Look at the top of the workspace: int main() { was placed BEFORE #include <iostream>!',
        'Also look at return 0; — right now it sits above cout, which stops the program too early!',
        'Drag blocks directly onto each other in the workspace to swap them into place.'
      ],
      explanation: {
        definition: 'Debugging means finding and fixing mistakes ("bugs") in existing code so the program works properly.',
        simpleExplanation: 'Real programmers spend lots of time fixing broken order! Moving #include <iostream> and using namespace std; back to the top, and moving return 0; below cout, repairs the entire program.',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int points = 25;\n  cout << "Level Up: " << points << endl;\n  return 0;\n}',
        exampleOutput: 'Level Up: 25',
        whyItWorks: 'Now headers load first, main() opens, points is declared before cout uses it, and return 0; runs last.'
      }
    },

    boss: {
      id: 'boss_1',
      mode: 'boss',
      title: 'BOSS LEVEL: Grand C++ Arena',
      topic: 'Full Multi-Concept C++ Challenge',
      question: 'FINAL BOSS! Assemble a complete C++ program with variables, a for-loop, an if-else check, and multiple outputs!',
      blocks: [
        { id: 'bs_1', code: '#include <iostream>', indent: 0 },
        { id: 'bs_2', code: 'using namespace std;', indent: 0 },
        { id: 'bs_3', code: 'int main() {', indent: 0 },
        { id: 'bs_4', code: 'int bonus = 2;', indent: 1 },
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
        'Start by setting up headers, main(), and both variables: bonus = 2 and power = 0.',
        'Next comes the for loop (i from 1 to 3) adding i * bonus into power, then close the loop with }.',
        'Finally check if (power >= 12) { ... } else { ... } before return 0; and the final }!'
      ],
      explanation: {
        definition: 'This Boss Program combines variables, arithmetic, a for loop, and an if-else decision into one real C++ application.',
        simpleExplanation: 'During the 3 loop rounds, power adds (1*2) + (2*2) + (3*2) = 2 + 4 + 6 = 12. Then the if-else sees power >= 12 is true and declares "Boss Defeated! Power: 12"!',
        exampleCode: '#include <iostream>\nusing namespace std;\nint main() {\n  int bonus = 2;\n  int power = 0;\n  for (int i = 1; i <= 3; i++) {\n    power = power + (i * bonus);\n  }\n  if (power >= 12) {\n    cout << "Boss Defeated! Power: " << power << endl;\n  } else {\n    cout << "Keep Training!" << endl;\n  }\n  return 0;\n}',
        exampleOutput: 'Boss Defeated! Power: 12',
        whyItWorks: 'Headers, variables, loop accumulation, conditional branching, output, and return 0 work together in clean top-to-bottom order.'
      }
    }
  };

  // Fix initialBrokenOrder in broken mission to match exact 7 block IDs cleanly
  SPECIAL_MODES.broken.initialBrokenOrder = [
    'bk_3', 'bk_1', 'bk_5', 'bk_6', 'bk_4', 'bk_2', 'bk_7'
  ];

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

