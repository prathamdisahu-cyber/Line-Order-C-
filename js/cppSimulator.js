/**
 * Line Order – C++ Coding Challenge
 * JavaScript-based C++ Code Validation & Execution Simulator
 *
 * NOTE: This is an educational JavaScript simulation engine designed for
 * interactive C++ puzzle validation and output previewing in the browser
 * (it does not invoke a native C++ compiler like g++).
 */
(function (global) {
  'use strict';

  class CppSimulator {
    /**
     * Validate and simulate an array of placed block objects (or nulls for empty slots).
     * @param {Array<Object|null>} placedBlocks
     * @param {Object} challenge - Level or Special Mode definition
     */
    static evaluate(placedBlocks, challenge) {
      const errors = [];
      const outputLines = [];
      let firstErrorIndex = -1;

      const recordError = (idx, msg) => {
        if (firstErrorIndex === -1) firstErrorIndex = idx;
        errors.push({ line: idx + 1, message: msg });
      };

      // 1. Check for empty slots
      const emptyIndices = [];
      placedBlocks.forEach((b, i) => {
        if (!b) emptyIndices.push(i + 1);
      });

      if (emptyIndices.length > 0) {
        return {
          isComplete: false,
          isValidSyntax: false,
          isCorrectChallenge: false,
          outputLines: [],
          errors: [{
            line: emptyIndices[0],
            message: `Empty slot(s) at position ${emptyIndices.join(', ')}. Drag all C++ code blocks into the workspace!`
          }],
          firstErrorIndex: emptyIndices[0] - 1,
          feedbackTitle: 'Incomplete Program!',
          feedbackMessage: `You still have ${emptyIndices.length} empty slot(s). Place every code block before checking!`
        };
      }

      const codes = placedBlocks.map((b) => b.code.trim());
      const ids = placedBlocks.map((b) => b.id);
      const fullCodeText = placedBlocks.map((b) => '  '.repeat(b.indent || 0) + b.code).join('\n');

      // 1b. If CppErrorSolver is loaded, run deep syntax/type/operator/loop/if diagnostics first
      if (global.CppErrorSolver) {
        const staticRes = global.CppErrorSolver.analyze(fullCodeText);
        if (staticRes.hasErrors) {
          const firstErr = staticRes.errors[0];
          return {
            isComplete: true,
            isValidSyntax: false,
            isCorrectChallenge: false,
            outputLines: [],
            simulatedOutput: '',
            expectedOutput: challenge.expectedOutput,
            errors: staticRes.errors.map((e) => ({
              line: e.lineNumber,
              message: `${e.errorName}: ${e.explanation}`
            })),
            errorDetails: firstErr,
            firstErrorIndex: Math.max(0, firstErr.lineNumber - 1),
            feedbackTitle: firstErr.errorName,
            feedbackMessage: `${firstErr.explanation} Why: ${firstErr.whyOccurred}`,
            fullCodeText,
            simulatedNote: 'Simulated via JavaScript C++ Lab Engine (Educational Preview)'
          };
        }
      }

      // 2. Structural C++ checks
      const includeIdx = codes.findIndex((c) => c.startsWith('#include'));
      const nsIdx = codes.findIndex((c) => c.startsWith('using namespace'));
      const mainIdx = codes.findIndex((c) => c.startsWith('int main()'));

      if (includeIdx !== 0) {
        recordError(
          includeIdx >= 0 ? includeIdx : 0,
          '#include <iostream> must be placed at Line 1 (the very top of your C++ file).'
        );
      }

      if (nsIdx !== -1 && includeIdx !== -1 && nsIdx < includeIdx) {
        recordError(nsIdx, '"using namespace std;" must come AFTER #include <iostream>.');
      } else if (nsIdx !== -1 && mainIdx !== -1 && nsIdx > mainIdx) {
        recordError(nsIdx, '"using namespace std;" belongs BEFORE int main() {.');
      }

      if (mainIdx === -1) {
        recordError(0, 'Missing "int main() {" entry point.');
      } else if (includeIdx !== -1 && mainIdx < includeIdx) {
        recordError(mainIdx, '"int main() {" cannot appear before #include <iostream>.');
      }

      // 3. Brace matching & block execution simulation
      let braceDepth = 0;
      let mainClosedAt = -1;
      let returnedEarly = false;
      let hasReturn = false;
      const vars = Object.create(null);

      // Helper to safely evaluate simple integer math expressions with known variables
      const evalExpr = (exprStr, localVars) => {
        let cleaned = exprStr.trim();
        // Replace variable names with values
        const tokens = cleaned.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
        for (const tok of tokens) {
          if (Object.prototype.hasOwnProperty.call(localVars, tok)) {
            const val = localVars[tok];
            cleaned = cleaned.replace(new RegExp(`\\b${tok}\\b`, 'g'), String(val));
          } else {
            return { ok: false, missingVar: tok };
          }
        }
        // Allow only numbers, spaces, operators + - * / % ( ) < > = ! & |
        if (!/^[0-9+\-*/%()<>=!&|\s]+$/.test(cleaned)) {
          return { ok: false, missingVar: null };
        }
        try {
          const val = Function(`"use strict"; return (${cleaned});`)();
          return { ok: true, value: typeof val === 'number' ? Math.trunc(val) : val };
        } catch (e) {
          return { ok: false, missingVar: null };
        }
      };

      // Helper to execute a single cout line
      const runCout = (line, localVars, lineIdx) => {
        // Strip leading cout << and trailing ;
        let body = line.replace(/^cout\s*<<\s*/, '').replace(/;\s*$/, '');
        const parts = body.split('<<').map((p) => p.trim());
        let out = '';
        let hasNewline = false;

        for (const part of parts) {
          if (part === 'endl') {
            hasNewline = true;
          } else if (/^".*"$/.test(part)) {
            out += part.slice(1, -1);
          } else {
            const res = evalExpr(part, localVars);
            if (!res.ok) {
              recordError(
                lineIdx,
                res.missingVar
                  ? `Variable "${res.missingVar}" is used in cout on Line ${lineIdx + 1} before it was declared!`
                  : `Cannot evaluate "${part}" in cout on Line ${lineIdx + 1}.`
              );
              return;
            }
            out += String(res.value);
          }
        }
        outputLines.push(out + (hasNewline ? '' : ''));
      };

      // Walk lines and simulate sequentially (handling 1-level for and if-else blocks cleanly)
      let i = 0;
      while (i < codes.length) {
        const line = codes[i];

        if (i <= Math.max(includeIdx, nsIdx) && (line.startsWith('#include') || line.startsWith('using namespace'))) {
          i++;
          continue;
        }

        if (mainClosedAt !== -1) {
          recordError(i, `Line ${i + 1} ("${line}") is placed AFTER main()'s closing brace "}". Move it inside main()!`);
          i++;
          continue;
        }

        if (line.startsWith('int main()')) {
          braceDepth++;
          i++;
          continue;
        }

        if (braceDepth === 0) {
          recordError(i, `Line ${i + 1} ("${line}") is outside int main() { ... }.`);
          i++;
          continue;
        }

        // Handle return 0;
        if (line.startsWith('return 0;')) {
          hasReturn = true;
          // Check if meaningful statements follow return 0; before closing }
          const remaining = codes.slice(i + 1).filter((c) => c !== '}');
          if (remaining.length > 0 && !returnedEarly) {
            returnedEarly = true;
            recordError(i, '"return 0;" ends the program early! Place it right before the final "}" after all statements.');
          }
          i++;
          continue;
        }

        // Handle closing brace of main
        if (line === '}') {
          braceDepth--;
          if (braceDepth === 0) {
            mainClosedAt = i;
          } else if (braceDepth < 0) {
            recordError(i, `Extra closing brace "}" at Line ${i + 1}.`);
          }
          i++;
          continue;
        }

        // Handle "} else {" out of place
        if (line.startsWith('} else {')) {
          recordError(i, '"} else {" must follow an "if (...) {" block!');
          i++;
          continue;
        }

        // Handle variable declaration: int x = expr;
        const declMatch = line.match(/^int\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/);
        if (declMatch) {
          const varName = declMatch[1];
          const res = evalExpr(declMatch[2], vars);
          if (!res.ok) {
            recordError(
              i,
              res.missingVar
                ? `Variable "${res.missingVar}" must be declared BEFORE "${varName}" uses it (Line ${i + 1}).`
                : `Invalid expression in declaration on Line ${i + 1}.`
            );
          } else {
            vars[varName] = res.value;
          }
          i++;
          continue;
        }

        // Handle assignment: total = total + i;
        const assignMatch = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);$/);
        if (assignMatch) {
          const varName = assignMatch[1];
          if (!Object.prototype.hasOwnProperty.call(vars, varName)) {
            recordError(i, `Variable "${varName}" must be declared before assigning to it on Line ${i + 1}.`);
          } else {
            const res = evalExpr(assignMatch[2], vars);
            if (!res.ok) {
              recordError(i, `Cannot evaluate "${assignMatch[2]}" on Line ${i + 1}.`);
            } else {
              vars[varName] = res.value;
            }
          }
          i++;
          continue;
        }

        // Handle cout
        if (line.startsWith('cout')) {
          if (includeIdx === -1 || i < includeIdx) {
            recordError(i, 'cout is used before #include <iostream>!');
          }
          runCout(line, vars, i);
          i++;
          continue;
        }

        // Handle for (int v = start; v <= end; v++) {
        const forMatch = line.match(/^for\s*\(\s*int\s+([A-Za-z_]\w*)\s*=\s*(\d+)\s*;\s*\1\s*<=\s*(\d+)\s*;\s*\1\+\+\s*\)\s*\{$/);
        if (forMatch) {
          const loopVar = forMatch[1];
          const startVal = parseInt(forMatch[2], 10);
          const endVal = parseInt(forMatch[3], 10);

          // Find matching } using nested brace depth
          let closeIdx = -1;
          let innerDepth = 1;
          for (let j = i + 1; j < codes.length; j++) {
            if (codes[j].endsWith('{') && !codes[j].startsWith('} else {')) {
              innerDepth++;
            } else if (codes[j] === '}') {
              innerDepth--;
              if (innerDepth === 0) {
                closeIdx = j;
                break;
              }
            }
            if (codes[j].startsWith('int main') || codes[j].startsWith('return 0')) {
              break;
            }
          }

          if (closeIdx === -1) {
            recordError(i, `The "for" loop on Line ${i + 1} is missing its closing brace "}".`);
            i++;
            continue;
          }

          const bodyLines = codes.slice(i + 1, closeIdx);
          if (bodyLines.some((b) => b.startsWith('if ') || b.startsWith('if(') || b.startsWith('for ') || b.startsWith('for('))) {
            recordError(i, `Check your braces near Line ${i + 1}: close the "for" loop with "}" before starting another block.`);
          } else if (bodyLines.length === 0) {
            recordError(i, `The "for" loop on Line ${i + 1} has nothing inside its braces!`);
          } else {
            for (let val = startVal; val <= endVal; val++) {
              const loopScope = Object.assign({}, vars);
              loopScope[loopVar] = val;
              bodyLines.forEach((bLine, offset) => {
                const lineIdx = i + 1 + offset;
                if (bLine.startsWith('cout')) {
                  runCout(bLine, loopScope, lineIdx);
                } else {
                  const bAssign = bLine.match(/^([A-Za-z_]\w*)\s*=\s*(.+);$/);
                  if (bAssign) {
                    const target = bAssign[1];
                    if (!Object.prototype.hasOwnProperty.call(vars, target)) {
                      recordError(lineIdx, `Variable "${target}" must be declared BEFORE the for loop!`);
                    } else {
                      const res = evalExpr(bAssign[2], loopScope);
                      if (res.ok) {
                        vars[target] = res.value;
                        loopScope[target] = res.value;
                      } else {
                        recordError(lineIdx, `Unknown variable "${res.missingVar || ''}" inside loop.`);
                      }
                    }
                  }
                }
              });
            }
          }
          i = closeIdx + 1;
          continue;
        }

        // Handle if (cond) { ... } else { ... } or if (cond) { ... }
        const ifMatch = line.match(/^if\s*\((.+)\)\s*\{$/);
        if (ifMatch) {
          const condExpr = ifMatch[1];
          let elseIdx = -1;
          let closeIdx = -1;
          for (let j = i + 1; j < codes.length; j++) {
            if (codes[j].startsWith('} else {') && elseIdx === -1) {
              elseIdx = j;
            } else if (codes[j] === '}') {
              closeIdx = j;
              break;
            }
          }

          if (closeIdx === -1) {
            recordError(i, `The "if" statement on Line ${i + 1} is missing its closing brace "}".`);
            i++;
            continue;
          }

          const condRes = evalExpr(condExpr, vars);
          if (!condRes.ok) {
            recordError(
              i,
              condRes.missingVar
                ? `Variable "${condRes.missingVar}" must be declared BEFORE the "if" check on Line ${i + 1}!`
                : `Invalid condition "${condExpr}" on Line ${i + 1}.`
            );
          } else {
            const branchLines = condRes.value
              ? codes.slice(i + 1, elseIdx !== -1 ? elseIdx : closeIdx)
              : (elseIdx !== -1 ? codes.slice(elseIdx + 1, closeIdx) : []);

            branchLines.forEach((bLine, offset) => {
              const lineIdx = (condRes.value ? i + 1 : (elseIdx !== -1 ? elseIdx + 1 : closeIdx)) + offset;
              if (bLine.startsWith('cout')) {
                runCout(bLine, vars, lineIdx);
              }
            });
          }
          i = closeIdx + 1;
          continue;
        }

        i++;
      }

      if (braceDepth > 0) {
        recordError(codes.length - 1, 'Missing a closing curly brace "}" at the end of your program.');
      }
      if (!hasReturn) {
        recordError(codes.length - 1, 'Missing "return 0;" inside int main().');
      }

      // 4. Compare against expected challenge sequence(s) AND verify any buggy lines were fixed
      const validOrders = challenge.validOrders || [challenge.correctOrder];
      const matchesOrder = validOrders.some(
        (seq) => seq.length === ids.length && seq.every((val, idx) => val === ids[idx])
      );

      const normalize = (s) => (s || '').replace(/\s+/g, ' ').replace(/\s*([();{}<>=+\-*/%])\s*/g, '$1').trim();
      const unfixedBlockIdx = placedBlocks.findIndex(
        (b) => b.fixedCode && normalize(b.code) !== normalize(b.fixedCode)
      );
      if (unfixedBlockIdx !== -1) {
        const target = placedBlocks[unfixedBlockIdx];
        recordError(
          unfixedBlockIdx,
          `Line ${unfixedBlockIdx + 1} ("${target.code}") still needs fixing for this challenge.`
        );
      }

      const isValidSyntax = errors.length === 0;
      const simulatedOutput = outputLines.join('\n');
      const outputMatches = simulatedOutput === challenge.expectedOutput;
      const isCorrectChallenge = isValidSyntax && matchesOrder && outputMatches;

      // Build clear student-friendly feedback
      let feedbackTitle = '';
      let feedbackMessage = '';

      if (isCorrectChallenge) {
        feedbackTitle = 'PERFECT! CODE ARRANGED SUCCESSFULLY!';
        feedbackMessage = 'Awesome job! Your C++ logic flows cleanly from top to bottom and produced the exact output.';
      } else if (!isValidSyntax) {
        feedbackTitle = 'Almost There — Check the Code Order!';
        feedbackMessage = errors[0].message;
      } else if (!matchesOrder || !outputMatches) {
        feedbackTitle = 'Logic Order Mismatch';
        feedbackMessage = `Your code runs, but the order doesn't match the goal yet. Expected output:\n${challenge.expectedOutput}`;
        if (firstErrorIndex === -1) {
          // Point to the first mismatched block
          for (let k = 0; k < challenge.correctOrder.length; k++) {
            if (ids[k] !== challenge.correctOrder[k]) {
              firstErrorIndex = k;
              break;
            }
          }
        }
      }

      return {
        isComplete: true,
        isValidSyntax,
        isCorrectChallenge,
        outputLines,
        simulatedOutput,
        expectedOutput: challenge.expectedOutput,
        errors,
        firstErrorIndex,
        feedbackTitle,
        feedbackMessage,
        fullCodeText: placedBlocks.map((b) => '  '.repeat(b.indent || 0) + b.code).join('\n'),
        simulatedNote: 'Simulated via JavaScript C++ Lab Engine (Educational Preview)'
      };
    }
  }

  global.CppSimulator = CppSimulator;
})(window);

