/**
 * Line Order – C++ Coding Challenge
 * Integrated C++ Error Solver Engine & 15 Progressive Debugging Challenges
 * Detects 10 common C++ errors (JS-based educational static analyzer) and
 * provides Error Name, Incorrect Line, Explanation, Cause, Fix, Correct Example,
 * and Future-Mistake Prevention tips for Class 6–8 students.
 */
(function (global) {
  'use strict';

  const CPP_KEYWORDS = new Set([
    'int', 'float', 'double', 'char', 'bool', 'void', 'string', 'return',
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue',
    'using', 'namespace', 'std', 'cout', 'cin', 'endl', 'main', 'true', 'false'
  ]);

  const DEBUGGING_CHALLENGES = [
    {
      id: 1,
      difficulty: 'Beginner',
      title: 'The Missing Semicolon',
      errorType: 'Missing Semicolon',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello Coder!" << endl\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello Coder!" << endl;\n  return 0;\n}',
      hint: 'Look closely at the end of Line 4 (the cout statement). Every C++ statement needs a punctuation mark!',
      avoidTip: 'Always end every statement inside main() (like cout, variables, and return 0) with a semicolon (;), just like ending a sentence with a period.'
    },
    {
      id: 2,
      difficulty: 'Beginner',
      title: 'Lost Header File',
      errorType: 'Missing Header File',
      buggyCode:
        'using namespace std;\nint main() {\n  cout << "C++ Lab Ready!" << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "C++ Lab Ready!" << endl;\n  return 0;\n}',
      hint: 'Check Line 1! Which header file must be included at the top before C++ can understand cout?',
      avoidTip: 'Whenever your program uses cout, cin, or endl, make #include <iostream> the very first line of your file.'
    },
    {
      id: 3,
      difficulty: 'Beginner',
      title: 'Backwards cout Arrows',
      errorType: 'Incorrect cout Statement',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout >> "Welcome to Class 7!" << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Welcome to Class 7!" << endl;\n  return 0;\n}',
      hint: 'Check the direction of the arrows right after "cout" on Line 4!',
      avoidTip: 'Remember: cout pushes output OUT to the screen using << (pointing left toward cout). Only cin uses >>.'
    },
    {
      id: 4,
      difficulty: 'Beginner',
      title: 'The Unclosed Curly Brace',
      errorType: 'Missing Bracket',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Braces matter!" << endl;\n  return 0;',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Braces matter!" << endl;\n  return 0;\n}',
      hint: 'Count the opening "{" and closing "}" braces in this program. Something is missing at the bottom!',
      avoidTip: 'Type the closing brace "}" right after you type an opening brace "{" so you never forget to close main(), loops, or if-blocks.'
    },
    {
      id: 5,
      difficulty: 'Beginner',
      title: 'Illegal Variable Name',
      errorType: 'Incorrect Variable Name',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int 1score = 90;\n  cout << 1score << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int score1 = 90;\n  cout << score1 << endl;\n  return 0;\n}',
      hint: 'Look at the variable name on Line 4 and Line 5. Can a C++ variable name start with a number?',
      avoidTip: 'Variable names in C++ must start with a letter or underscore (_), never with a digit (e.g. use score1 instead of 1score).'
    },
    {
      id: 6,
      difficulty: 'Intermediate',
      title: 'Wrong Data Type',
      errorType: 'Incorrect Data Type',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int city = "Delhi";\n  cout << city << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  string city = "Delhi";\n  cout << city << endl;\n  return 0;\n}',
      hint: 'Look at Line 4! "Delhi" is text inside quotes, but the variable type says int (whole numbers)!',
      avoidTip: 'Match data types to your values: use int for whole numbers (like 25), and string for text in quotes (like "Delhi").'
    },
    {
      id: 7,
      difficulty: 'Intermediate',
      title: 'Mystery Variable',
      errorType: 'Undeclared Variable',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int a = 10;\n  int sum = a + b;\n  cout << sum << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int a = 10;\n  int b = 5;\n  int sum = a + b;\n  cout << sum << endl;\n  return 0;\n}',
      hint: 'Line 5 adds "a + b", but where was "b" ever created or given a value?',
      avoidTip: 'Always declare and initialize every variable (like int b = 5;) BEFORE you use it in a calculation or cout.'
    },
    {
      id: 8,
      difficulty: 'Intermediate',
      title: 'Wrong Multiplication Symbol',
      errorType: 'Incorrect Operator',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int area = 6 x 4;\n  cout << area << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int area = 6 * 4;\n  cout << area << endl;\n  return 0;\n}',
      hint: 'Look at Line 4: C++ does not use the letter "x" to multiply two numbers!',
      avoidTip: 'Use the asterisk (*) for multiplication and forward slash (/) for division in C++, never the letter x.'
    },
    {
      id: 9,
      difficulty: 'Intermediate',
      title: 'Missing Quotes in Text',
      errorType: 'Incorrect cout Statement',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello Student << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello Student" << endl;\n  return 0;\n}',
      hint: 'Check Line 4 carefully: the text string opens with a double quote ", but where does it close?',
      avoidTip: 'Always check that every opening quote " has a matching closing quote " before writing << endl;.'
    },
    {
      id: 10,
      difficulty: 'Intermediate',
      title: 'The Assignment vs Comparison Trap',
      errorType: 'Incorrect Operator',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int num = 10;\n  if (num = 10) {\n    cout << "Equal!" << endl;\n  }\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int num = 10;\n  if (num == 10) {\n    cout << "Equal!" << endl;\n  }\n  return 0;\n}',
      hint: 'Check the if condition on Line 5: "=" assigns a value, while comparing two values needs TWO equals signs!',
      avoidTip: 'Use single = to store a value (int num = 10;), and double == to compare values inside an if condition (if (num == 10)).'
    },
    {
      id: 11,
      difficulty: 'Advanced',
      title: 'Missing if Parentheses',
      errorType: 'Incorrect if-else Condition',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int marks = 80;\n  if marks >= 50 {\n    cout << "Pass!" << endl;\n  }\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int marks = 80;\n  if (marks >= 50) {\n    cout << "Pass!" << endl;\n  }\n  return 0;\n}',
      hint: 'Look at Line 5! In C++, every if condition must be wrapped inside round parentheses ( ... ).',
      avoidTip: 'Always put parentheses around your if condition: write if (condition) { ... }, never if condition { ... }.'
    },
    {
      id: 12,
      difficulty: 'Advanced',
      title: 'The Sneaky if Semicolon',
      errorType: 'Incorrect if-else Condition',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int age = 12;\n  if (age >= 13); {\n    cout << "Teen" << endl;\n  }\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int age = 12;\n  if (age >= 13) {\n    cout << "Teen" << endl;\n  }\n  return 0;\n}',
      hint: 'Look right between ")" and "{" on Line 5! There is an unwanted punctuation mark breaking the if statement.',
      avoidTip: 'Never put a semicolon (;) right after if (...) or for (...), because it ends the statement before the curly braces run!'
    },
    {
      id: 13,
      difficulty: 'Advanced',
      title: 'Comma Bug in For Loop',
      errorType: 'Incorrect Loop Syntax',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1, i <= 3, i++) {\n    cout << i << endl;\n  }\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1; i <= 3; i++) {\n    cout << i << endl;\n  }\n  return 0;\n}',
      hint: 'Check Line 4 inside the for loop! The three parts of a for loop must be separated by semicolons (;), not commas (,).',
      avoidTip: 'Remember the 3-part for-loop rhythm: for (start; condition; step) — separated strictly by semicolons (;).'
    },
    {
      id: 14,
      difficulty: 'Advanced',
      title: 'Misspelled cout & Missing Brace',
      errorType: 'Incorrect cout Statement',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1; i <= 2; i++) {\n    count << i << endl;\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 1; i <= 2; i++) {\n    cout << i << endl;\n  }\n  return 0;\n}',
      hint: 'There are TWO bugs here: check the spelling of "cout" on Line 5, and check if the for loop ever closed its "}"!',
      avoidTip: 'Double-check spelling ("cout", not "count") and make sure every loop has its own closing brace "}" before return 0;.'
    },
    {
      id: 15,
      difficulty: 'Advanced',
      title: 'Master Debugger Challenge',
      errorType: 'Multiple C++ Errors',
      buggyCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 0\n  for (int i = 1; i <= 3; i++) {\n    total = total + i;\n  }\n  if (total = 6) {\n    cout << "Sum: " << total << endl;\n  }\n  return 0;\n}',
      fixedCode:
        '#include <iostream>\nusing namespace std;\nint main() {\n  int total = 0;\n  for (int i = 1; i <= 3; i++) {\n    total = total + i;\n  }\n  if (total == 6) {\n    cout << "Sum: " << total << endl;\n  }\n  return 0;\n}',
      hint: 'Inspect Line 4 (missing semicolon) and Line 8 (= instead of == inside if)!',
      avoidTip: 'Review code line-by-line from top to bottom: check semicolons (;), braces { }, variable types, and == inside if-checks.'
    }
  ];

  class CppErrorSolver {
    /**
     * Inspects C++ source text and returns all detected errors with rich
     * student-friendly educational details.
     * @param {string} sourceCode
     * @returns {{ hasErrors: boolean, errors: Array<Object>, cleanLines: Array<string> }}
     */
    static analyze(sourceCode) {
      const rawLines = (sourceCode || '').split(/\r?\n/);
      const errors = [];
      const declaredVars = new Map(); // name -> { type, line }
      let hasIostream = false;
      let hasMain = false;
      let braceBalance = 0;
      let lastIfClosedAt = -2;

      const addError = (cfg) => {
        errors.push({
          lineNumber: cfg.lineNumber,
          errorName: cfg.errorName,
          incorrectLine: cfg.incorrectLine,
          explanation: cfg.explanation,
          whyOccurred: cfg.whyOccurred,
          howToFix: cfg.howToFix,
          correctExample: cfg.correctExample,
          hint: cfg.hint,
          avoidTip: cfg.avoidTip
        });
      };

      // Quick pass for header check
      const joined = sourceCode || '';
      if (/\#include\s*<\s*iostream\s*>/.test(joined)) {
        hasIostream = true;
      }

      rawLines.forEach((raw, idx) => {
        const lineNum = idx + 1;
        const line = raw.trim();
        if (!line || line.startsWith('//')) return;

        // 1. Misspelled or malformed #include
        if (line.startsWith('#include')) {
          if (!/^#include\s*<\s*iostream\s*>$/.test(line)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Missing / Incorrect Header File',
              incorrectLine: line,
              explanation: 'The #include header line is incomplete or misspelled.',
              whyOccurred: 'C++ needs the exact header name <iostream> wrapped in < > angle brackets without a semicolon.',
              howToFix: 'Write #include <iostream> exactly at Line 1.',
              correctExample: '#include <iostream>',
              hint: 'Check the spelling and angle brackets < > on the #include line.',
              avoidTip: 'Always write #include <iostream> at the very top whenever your program prints with cout.'
            });
          } else {
            hasIostream = true;
          }
          return;
        }

        // Track curly braces
        const opens = (line.match(/\{/g) || []).length;
        const closes = (line.match(/\}/g) || []).length;
        braceBalance += opens - closes;

        // Check unclosed double quotes
        const quoteCount = (line.match(/(?<!\\)"/g) || []).length;
        if (quoteCount % 2 !== 0) {
          addError({
            lineNumber: lineNum,
            errorName: 'Incorrect cout / Unclosed Quotes',
            incorrectLine: line,
            explanation: 'A text string starts with " but does not have a closing " quote.',
            whyOccurred: 'C++ cannot tell where your text ends and where << endl begins without the closing quote.',
            howToFix: 'Add the missing double quote " at the end of your text.',
            correctExample: 'cout << "Hello Student" << endl;',
            hint: `Count the double quotes (") on Line ${lineNum}—there should be an even number!`,
            avoidTip: 'Always close every string with " before adding << endl;.'
          });
        }

        // Check parentheses balance on line
        const openParen = (line.match(/\(/g) || []).length;
        const closeParen = (line.match(/\)/g) || []).length;
        if (openParen !== closeParen) {
          addError({
            lineNumber: lineNum,
            errorName: 'Missing Bracket / Parenthesis',
            incorrectLine: line,
            explanation: `The number of "(" and ")" parentheses does not match on Line ${lineNum}.`,
            whyOccurred: 'Every opening parenthesis "(" in main(), if(), or for() must have a matching ")".',
            howToFix: 'Add the missing "(" or ")" parenthesis.',
            correctExample: 'if (marks >= 50) {',
            hint: `Check the round parentheses ( ) on Line ${lineNum}.`,
            avoidTip: 'Pair opening "(" and closing ")" parentheses immediately as you write functions, conditions, or loops.'
          });
        }

        // Track main()
        if (/^int\s+main\s*\(\s*\)/.test(line)) {
          hasMain = true;
          if (!line.includes('{')) {
            // allow next line '{', only warn if no '{' anywhere after
            const nextTrim = (rawLines[idx + 1] || '').trim();
            if (nextTrim !== '{') {
              addError({
                lineNumber: lineNum,
                errorName: 'Missing Bracket',
                incorrectLine: line,
                explanation: 'int main() is missing its opening curly brace "{".',
                whyOccurred: 'Every function needs { } to hold its statements.',
                howToFix: 'Add "{" at the end of int main() {.',
                correctExample: 'int main() {',
                hint: 'Check if int main() has an opening curly brace "{".',
                avoidTip: 'Always write int main() { with its opening brace and matching } at the bottom.'
              });
            }
          }
          return;
        }

        // Standalone brace lines
        if (line === '{' || line === '}') {
          if (line === '}') lastIfClosedAt = lineNum;
          return;
        }

        // 2. using namespace std;
        if (line.startsWith('using namespace')) {
          if (!line.endsWith(';')) {
            addError({
              lineNumber: lineNum,
              errorName: 'Missing Semicolon',
              incorrectLine: line,
              explanation: '"using namespace std;" is missing a semicolon (;) at the end.',
              whyOccurred: 'In C++, statements like using namespace std; must end with a semicolon.',
              howToFix: 'Add ";" at the end of the line.',
              correctExample: 'using namespace std;',
              hint: `Check the end of Line ${lineNum} for a missing semicolon!`,
              avoidTip: 'Remember that every statement (except #include and lines ending in { or }) ends with ";".'
            });
          }
          return;
        }

        // 3. for loop checks
        if (/^for\b/.test(line)) {
          if (/^for\s*\([^)]*\)\s*;/.test(line)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Loop Syntax',
              incorrectLine: line,
              explanation: 'There is an extra semicolon ";" right after the for(...) parentheses.',
              whyOccurred: 'A semicolon right after for(...) makes an empty loop that finishes immediately without running the { } block!',
              howToFix: 'Remove the ";" between ")" and "{".',
              correctExample: 'for (int i = 1; i <= 3; i++) {',
              hint: `Look between ")" and "{" on Line ${lineNum}—there shouldn't be a semicolon there!`,
              avoidTip: 'Never place a semicolon right after for(...) or if(...) before "{".'
            });
          }
          const parenMatch = line.match(/^for\s*\(([^)]*)\)/);
          if (!parenMatch) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Loop Syntax',
              incorrectLine: line,
              explanation: 'The for loop is missing parentheses around its loop header.',
              whyOccurred: 'A C++ for loop requires (init; condition; update) inside parentheses.',
              howToFix: 'Wrap the 3 loop parts inside ( ) separated by semicolons.',
              correctExample: 'for (int i = 1; i <= 3; i++) {',
              hint: `Check the parentheses and 3 parts of the for loop on Line ${lineNum}.`,
              avoidTip: 'Always follow the template: for (int i = 1; i <= N; i++) {.'
            });
          } else {
            const inner = parenMatch[1];
            const semiCount = (inner.match(/;/g) || []).length;
            if (semiCount !== 2 || inner.includes(',')) {
              addError({
                lineNumber: lineNum,
                errorName: 'Incorrect Loop Syntax',
                incorrectLine: line,
                explanation: 'The for loop uses commas or is missing one of the two required semicolons inside ( ).',
                whyOccurred: 'C++ requires exactly 2 semicolons separating start; condition; update—not commas.',
                howToFix: 'Replace commas with semicolons so there are 3 parts separated by ";".',
                correctExample: 'for (int i = 1; i <= 3; i++) {',
                hint: `Check inside for(...) on Line ${lineNum}: use semicolons (;), not commas (,).`,
                avoidTip: 'Remember the 3-part for-loop rhythm: for (start; condition; step) separated by semicolons (;).'
              });
            }
            const loopVarMatch = inner.match(/\bint\s+([A-Za-z_]\w*)/);
            if (loopVarMatch) {
              declaredVars.set(loopVarMatch[1], { type: 'int', line: lineNum });
            }
          }
          return;
        }

        // 4. if / else checks
        if (/^\}?\s*else\b/.test(line) && !/^else\s+if\b/.test(line)) {
          if (!line.startsWith('}') && lastIfClosedAt !== lineNum - 1) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect if-else Condition',
              incorrectLine: line,
              explanation: '"else" appears without a matching closed "if" block right before it.',
              whyOccurred: 'An else block can only follow immediately after an if (...) { ... } block.',
              howToFix: 'Make sure an if (...) { ... } block closes with "}" right before else {.',
              correctExample: '} else {\n  cout << "Try Again" << endl;\n}',
              hint: `Check what comes directly before Line ${lineNum}.`,
              avoidTip: 'Always attach "} else {" directly after the closing brace of an if block.'
            });
          }
          return;
        }

        if (/^if\b/.test(line)) {
          if (!/^if\s*\(.+\)/.test(line)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect if-else Condition',
              incorrectLine: line,
              explanation: 'The "if" condition is missing round parentheses ( ... ).',
              whyOccurred: 'C++ requires every condition after "if" to be wrapped inside parentheses.',
              howToFix: 'Wrap the condition in parentheses: if (condition) {.',
              correctExample: 'if (marks >= 50) {',
              hint: `Check Line ${lineNum}: did you put ( ) around your condition?`,
              avoidTip: 'Always write if (condition) { ... }, never if condition { ... }.'
            });
          } else {
            if (/^if\s*\([^)]*\)\s*;/.test(line)) {
              addError({
                lineNumber: lineNum,
                errorName: 'Incorrect if-else Condition',
                incorrectLine: line,
                explanation: 'There is an extra semicolon ";" right after if (...).',
                whyOccurred: 'A semicolon after if(...) ends the condition early so the { } block runs unconditionally!',
                howToFix: 'Delete the ";" between ")" and "{".',
                correctExample: 'if (age >= 13) {',
                hint: `Remove the sneaky ";" between ")" and "{" on Line ${lineNum}!`,
                avoidTip: 'Never place a semicolon right after if (...) before "{".'
              });
            }
            const condMatch = line.match(/^if\s*\(([^)]*)\)/);
            if (condMatch) {
              const cond = condMatch[1];
              // Detect single '=' instead of '=='
              if (/[^=!<>]=[^=]/.test(cond)) {
                addError({
                  lineNumber: lineNum,
                  errorName: 'Incorrect Operator (= vs ==)',
                  incorrectLine: line,
                  explanation: 'Single "=" was used inside an if condition instead of "==".',
                  whyOccurred: 'In C++, "=" assigns a new value, whereas "==" checks whether two values are equal.',
                  howToFix: 'Replace "=" with "==" inside the if condition.',
                  correctExample: 'if (num == 10) {',
                  hint: `Check the equals sign on Line ${lineNum}: comparing values needs TWO equals signs (==)!`,
                  avoidTip: 'Use = to assign variables and == to compare values inside if statements.'
                });
              }
              // Check undeclared vars in condition
              const condVars = cond.match(/[A-Za-z_]\w*/g) || [];
              condVars.forEach((v) => {
                if (!CPP_KEYWORDS.has(v) && !declaredVars.has(v)) {
                  addError({
                    lineNumber: lineNum,
                    errorName: 'Undeclared Variable',
                    incorrectLine: line,
                    explanation: `Variable "${v}" is checked in "if" before it was declared.`,
                    whyOccurred: 'C++ must know a variable exists and has a type before testing it.',
                    howToFix: `Declare "int ${v} = ...;" above Line ${lineNum}.`,
                    correctExample: `int ${v} = 10;\nif (${v} >= 5) {`,
                    hint: `Where was "${v}" declared before Line ${lineNum}?`,
                    avoidTip: 'Always declare every variable before using it in an if condition.'
                  });
                }
              });
            }
          }
          return;
        }

        // 5. Missing semicolon on normal statements
        if (!line.endsWith(';') && !line.endsWith('{') && !line.endsWith('}')) {
          addError({
            lineNumber: lineNum,
            errorName: 'Missing Semicolon',
            incorrectLine: line,
            explanation: `Line ${lineNum} is missing a semicolon (;) at the end.`,
            whyOccurred: 'Every C++ instruction (declarations, math, cout, return 0) must end with ";".',
            howToFix: `Add ";" at the end of Line ${lineNum}.`,
            correctExample: `${line};`,
            hint: `Look at the very end of Line ${lineNum}—something small is missing!`,
            avoidTip: 'Always check the end of every C++ statement for a semicolon (;).'
          });
        }

        // 6. Variable declaration checks (int, string, float, double, bool, char)
        const varDecl = line.match(/^(int|string|float|double|bool|char)\s+([^\s=;]+)\s*(==|=)?\s*(.*?);?$/);
        if (varDecl) {
          const vType = varDecl[1];
          const vName = varDecl[2];
          const op = varDecl[3];
          const rhs = (varDecl[4] || '').trim();

          // Invalid variable name checks
          if (/^\d/.test(vName) || CPP_KEYWORDS.has(vName) || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(vName)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Variable Name',
              incorrectLine: line,
              explanation: `"${vName}" is not a valid C++ variable name.`,
              whyOccurred: 'Variable names cannot start with a digit, contain spaces/symbols, or be a reserved C++ keyword.',
              howToFix: 'Start the variable name with a letter (for example: score1 instead of 1score).',
              correctExample: 'int score1 = 90;',
              hint: `Check the variable name "${vName}" on Line ${lineNum}—does it start with a number or invalid symbol?`,
              avoidTip: 'Always start variable names with a letter (a-z) or underscore (_), never with a number.'
            });
          } else {
            declaredVars.set(vName, { type: vType, line: lineNum });
          }

          if (op === '==') {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Operator',
              incorrectLine: line,
              explanation: '"==" was used when declaring a variable instead of "=".',
              whyOccurred: 'Single "=" assigns a value to a variable; "==" is only for comparing.',
              howToFix: 'Replace "==" with single "=".',
              correctExample: `${vType} ${vName} = ${rhs || '0'};`,
              hint: `Check the operator on Line ${lineNum}: storing a value uses one "=".`,
              avoidTip: 'Use single = when creating variables, and double == inside if conditions.'
            });
          }

          // Data type mismatch checks
          if (vType === 'int' && /^".*"$/.test(rhs)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Data Type',
              incorrectLine: line,
              explanation: `You put text (${rhs}) inside an "int" variable, which only stores whole numbers.`,
              whyOccurred: 'An int variable can only hold integers like 10 or -5, not quoted text strings.',
              howToFix: `Change the type from "int" to "string", or store a whole number instead.`,
              correctExample: `string ${vName} = ${rhs};`,
              hint: `Look at the data type on Line ${lineNum}: can an "int" hold words inside quotes?`,
              avoidTip: 'Match data types to values: int for whole numbers, double for decimals, string for quoted text.'
            });
          } else if (vType === 'string' && /^\d+$/.test(rhs)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Data Type',
              incorrectLine: line,
              explanation: `A number (${rhs}) was assigned to a "string" variable without quotes.`,
              whyOccurred: 'string variables store text wrapped in double quotes "...".',
              howToFix: `Use "int" for numbers or wrap the value in quotes "${rhs}".`,
              correctExample: `int ${vName} = ${rhs};`,
              hint: `Check the data type on Line ${lineNum}: numbers don't belong in string without quotes!`,
              avoidTip: 'Use int for numbers you want to calculate with, and string for quoted text.'
            });
          }

          // Check incorrect 'x' multiplication operator (e.g. 6 x 4)
          if (/\b[A-Za-z0-9_]+\s+x\s+[A-Za-z0-9_]+\b/.test(rhs)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect Operator',
              incorrectLine: line,
              explanation: 'The letter "x" was used for multiplication instead of "*".',
              whyOccurred: 'C++ treats "x" as a variable name, not a multiplication sign.',
              howToFix: 'Replace "x" with the asterisk operator "*".',
              correctExample: `${vType} ${vName} = ${rhs.replace(/\s+x\s+/g, ' * ')};`,
              hint: `Look at the math expression on Line ${lineNum}—what symbol does C++ use to multiply?`,
              avoidTip: 'Always use * for multiplication and / for division in C++.'
            });
          } else if (rhs) {
            // Undeclared variables in RHS expression (ignoring quoted strings)
            const rhsNoStr = rhs.replace(/"[^"]*"/g, '');
            const tokens = rhsNoStr.match(/[A-Za-z_]\w*/g) || [];
            tokens.forEach((tok) => {
              if (!CPP_KEYWORDS.has(tok) && !declaredVars.has(tok) && tok !== vName) {
                addError({
                  lineNumber: lineNum,
                  errorName: 'Undeclared Variable',
                  incorrectLine: line,
                  explanation: `Variable "${tok}" is used on Line ${lineNum} before it has been declared.`,
                  whyOccurred: 'C++ reads top-to-bottom and does not recognize a variable until you create it with a type.',
                  howToFix: `Declare "int ${tok} = ...;" above Line ${lineNum}.`,
                  correctExample: `int ${tok} = 5;\n${line}`,
                  hint: `Where was "${tok}" created before Line ${lineNum}?`,
                  avoidTip: 'Always declare and assign every variable before using it in math or cout.'
                });
              }
            });
          }
          return;
        }

        // Check space in variable declaration: e.g. int my score = 5;
        const spaceVarMatch = line.match(/^(int|string|float|double)\s+([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*=/);
        if (spaceVarMatch) {
          addError({
            lineNumber: lineNum,
            errorName: 'Incorrect Variable Name',
            incorrectLine: line,
            explanation: `Variable name "${spaceVarMatch[2]} ${spaceVarMatch[3]}" contains a space.`,
            whyOccurred: 'C++ variable names must be one single word without spaces.',
            howToFix: `Join the words like "${spaceVarMatch[2]}_${spaceVarMatch[3]}" or "${spaceVarMatch[2]}${spaceVarMatch[3]}".`,
            correctExample: `${spaceVarMatch[1]} ${spaceVarMatch[2]}_${spaceVarMatch[3]} = 5;`,
            hint: `Check Line ${lineNum}: can a variable name have a space in it?`,
            avoidTip: 'Never put spaces inside variable names—use camelCase (myScore) or underscores (my_score).'
          });
          return;
        }

        // 7. cout checks (including 'count' typo and '>>' wrong direction)
        if (/^count\s*<</.test(line)) {
          addError({
            lineNumber: lineNum,
            errorName: 'Incorrect cout Statement',
            incorrectLine: line,
            explanation: '"count" was typed instead of "cout".',
            whyOccurred: 'The C++ output command is "cout" (Console Output), not the English word "count".',
            howToFix: 'Change "count" to "cout".',
            correctExample: line.replace(/^count\b/, 'cout'),
            hint: `Look carefully at the spelling of the print command on Line ${lineNum}!`,
            avoidTip: 'Remember: cout = "c" (console) + "out" (output) — no "n" inside!'
          });
          return;
        }

        if (/^cout\b/.test(line)) {
          if (!hasIostream) {
            addError({
              lineNumber: lineNum,
              errorName: 'Missing Header File',
              incorrectLine: line,
              explanation: '"cout" is used without #include <iostream> at the top of the program.',
              whyOccurred: 'cout lives inside the <iostream> header file.',
              howToFix: 'Add #include <iostream> as Line 1.',
              correctExample: '#include <iostream>\nusing namespace std;',
              hint: 'Check the very top of your program—is the iostream header included?',
              avoidTip: 'Always begin C++ programs that print text with #include <iostream>.'
            });
          }

          if (/cout\s*>>/.test(line) || />>\s*endl/.test(line)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect cout Statement',
              incorrectLine: line,
              explanation: 'Wrong insertion arrows ">>" were used with cout.',
              whyOccurred: 'cout sends data OUT to the screen using "<<", whereas ">>" is only for input (cin).',
              howToFix: 'Replace ">>" with "<<" in your cout statement.',
              correctExample: line.replace(/>>/g, '<<'),
              hint: `Check which way the arrows point on Line ${lineNum}: cout always uses <<!`,
              avoidTip: 'Remember: cout << (arrows point toward cout); cin >> (arrows point toward the variable).'
            });
          } else if (!/cout\s*<</.test(line)) {
            addError({
              lineNumber: lineNum,
              errorName: 'Incorrect cout Statement',
              incorrectLine: line,
              explanation: 'cout is missing the "<<" operator before the value to print.',
              whyOccurred: 'C++ needs "<<" to connect cout with the text or variables you want to display.',
              howToFix: 'Place "<<" right after cout.',
              correctExample: 'cout << "Hello!" << endl;',
              hint: `Check right after "cout" on Line ${lineNum}—are the << arrows missing?`,
              avoidTip: 'Always connect every item in a cout statement using <<.'
            });
          }

          // Check undeclared variables inside cout (ignoring quoted strings and keywords)
          const bodyNoStrings = line.replace(/"[^"]*"/g, '');
          const exprTokens = bodyNoStrings.match(/[A-Za-z_]\w*/g) || [];
          exprTokens.forEach((tok) => {
            if (!CPP_KEYWORDS.has(tok) && !declaredVars.has(tok)) {
              addError({
                lineNumber: lineNum,
                errorName: 'Undeclared Variable',
                incorrectLine: line,
                explanation: `Variable "${tok}" is printed on Line ${lineNum}, but it was never declared.`,
                whyOccurred: 'You must create a variable with int/string before printing it (or wrap text in "quotes" if you meant text).',
                howToFix: `Declare "${tok}" before Line ${lineNum}, or put quotes around "${tok}" if it is text.`,
                correctExample: `int ${tok} = 10;\ncout << ${tok} << endl;`,
                hint: `Check "${tok}" on Line ${lineNum}—is it an undeclared variable or missing quotes?`,
                avoidTip: 'Always declare variables before printing them, and wrap literal words in "double quotes".'
              });
            }
          });
        }
      });

      // Program-level missing header / main / unclosed brace checks
      if (!hasIostream && !errors.some((e) => e.errorName.includes('Header'))) {
        addError({
          lineNumber: 1,
          errorName: 'Missing Header File',
          incorrectLine: rawLines[0] || '(empty)',
          explanation: 'The program is missing #include <iostream> at the top.',
          whyOccurred: 'Without #include <iostream>, C++ cannot recognize cout or endl.',
          howToFix: 'Add "#include <iostream>" at Line 1.',
          correctExample: '#include <iostream>\nusing namespace std;',
          hint: 'Look at Line 1—did you forget the #include <iostream> header?',
          avoidTip: 'Always start every C++ console program with #include <iostream>.'
        });
      }

      if (!hasMain && rawLines.some((l) => l.trim().length > 0)) {
        addError({
          lineNumber: 1,
          errorName: 'Missing Main Function',
          incorrectLine: rawLines[0] || '',
          explanation: 'No "int main() {" function was found.',
          whyOccurred: 'Every C++ program must have an int main() { ... } entry function.',
          howToFix: 'Wrap your code inside int main() { ... }.',
          correctExample: 'int main() {\n  return 0;\n}',
          hint: 'Where does int main() { start in this program?',
          avoidTip: 'Every C++ executable program begins at int main().'
        });
      }

      if (braceBalance > 0) {
        addError({
          lineNumber: rawLines.length,
          errorName: 'Missing Bracket',
          incorrectLine: rawLines[rawLines.length - 1] || '}',
          explanation: `Missing ${braceBalance} closing curly brace(s) "}" at the end of a block or main().`,
          whyOccurred: 'Every opening brace "{" must have a matching closing brace "}".',
          howToFix: 'Add the missing "}" closing brace(s).',
          correctExample: '  return 0;\n}',
          hint: 'Count every "{" and "}" in the code—one closing "}" is missing!',
          avoidTip: 'Pair every "{" with its closing "}" right away so blocks stay balanced.'
        });
      } else if (braceBalance < 0) {
        addError({
          lineNumber: rawLines.length,
          errorName: 'Extra Closing Bracket',
          incorrectLine: rawLines[rawLines.length - 1] || '}',
          explanation: 'There is an extra "}" closing brace with no matching "{".',
          whyOccurred: 'Too many "}" braces break the block structure of C++.',
          howToFix: 'Remove the extra "}" brace.',
          correctExample: '}',
          hint: 'Count your curly braces—there is one too many "}"!',
          avoidTip: 'Keep braces neatly indented so extra "}" braces stand out immediately.'
        });
      }

      return {
        hasErrors: errors.length > 0,
        errors,
        lines: rawLines
      };
    }
  }

  global.CppErrorSolver = CppErrorSolver;
  global.ERROR_SOLVER_CHALLENGES = DEBUGGING_CHALLENGES;
})(window);

