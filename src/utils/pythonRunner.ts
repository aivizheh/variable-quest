import { DataType, ValidationResult } from '../types';

export function runPythonCode(code: string, currentContext: Record<string, any> = {}): ValidationResult {
  const vars: Record<string, any> = { ...currentContext };
  const logs: string[] = [];
  const lines = code.split('\n');

  try {
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      
      // Skip empty lines or full comments
      if (!line || line.startsWith('#')) {
        continue;
      }

      // Remove inline comments (# ...)
      if (line.includes('#')) {
        line = line.substring(0, line.indexOf('#')).trim();
      }

      // Check for print statement
      if (line.startsWith('print(') && line.endsWith(')')) {
        const inner = line.slice(6, -1).trim();
        if ((inner.startsWith('"') && inner.endsWith('"')) || (inner.startsWith("'") && inner.endsWith("'"))) {
          logs.push(inner.slice(1, -1));
        } else if (inner in vars) {
          logs.push(String(vars[inner]));
        } else if (!isNaN(Number(inner))) {
          logs.push(inner);
        } else if (inner === 'True' || inner === 'False') {
          logs.push(inner);
        } else {
          // Check if case sensitivity issue
          const lowerVars = Object.keys(vars).map(k => k.toLowerCase());
          const foundLowerIndex = lowerVars.indexOf(inner.toLowerCase());
          if (foundLowerIndex !== -1) {
            const actualName = Object.keys(vars)[foundLowerIndex];
            return {
              isValid: false,
              message: `خطای نام متغیر: پایتون به حروف کوچک و بزرگ حساس است (Case-Sensitive). متغیر شما "${actualName}" است اما شما "${inner}" نوشته‌اید.`,
              suggestedFix: `عبارت print(${actualName}) را امتحان کنید.`,
              extractedVariables: vars
            };
          }
          return {
            isValid: false,
            message: `خطای NameError: متغیر "${inner}" تعریف نشده است! ابتدا باید آن را مقداردهی کنید.`,
            suggestedFix: `${inner} = 100`,
            extractedVariables: vars
          };
        }
        continue;
      }

      // Check tuple swap pattern: x, y = y, x
      if (line.includes(',') && line.includes('=')) {
        const [left, right] = line.split('=').map(s => s.trim());
        const leftVars = left.split(',').map(s => s.trim());
        const rightExprs = right.split(',').map(s => s.trim());

        if (leftVars.length === 2 && rightExprs.length === 2) {
          const val1 = evaluateExpression(rightExprs[0], vars);
          const val2 = evaluateExpression(rightExprs[1], vars);
          vars[leftVars[0]] = val1;
          vars[leftVars[1]] = val2;
          logs.push(`مقادیر ${leftVars[0]} و ${leftVars[1]} جابه‌جا شدند.`);
          continue;
        }
      }

      // Single Assignment: var_name = expression
      if (line.includes('=')) {
        const equalIdx = line.indexOf('=');
        const varName = line.substring(0, equalIdx).trim();
        const exprStr = line.substring(equalIdx + 1).trim();

        // Validate variable name syntax
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(varName)) {
          return {
            isValid: false,
            message: `نام متغیر معتبر نیست ("${varName}"). نام متغیر در پایتون باید با حرف یا _ شروع شود و فاصله نداشته باشد.`,
            suggestedFix: varName.replace(/\s+/g, '_'),
            extractedVariables: vars
          };
        }

        // Check missing quotes on obvious text value
        if (exprStr === 'Amir' || exprStr === 'Python' || exprStr === 'Hero' || exprStr === 'Alex') {
          return {
            isValid: false,
            message: `خطای رشته (String): مقادیر متنی در پایتون باید داخل کوتیشن قرار گیرند مانند "${exprStr}"`,
            suggestedFix: `${varName} = "${exprStr}"`,
            extractedVariables: vars
          };
        }

        const value = evaluateExpression(exprStr, vars);

        if (value === undefined || Number.isNaN(value)) {
          return {
            isValid: false,
            message: `خطای محاسباتی در عبارت: "${exprStr}" قابل ارزیابی نیست.`,
            extractedVariables: vars
          };
        }

        vars[varName] = value;
        logs.push(`متغیر ${varName} = ${value} مقداردهی شد.`);
        continue;
      }

      // Standalone keyword or bad line
      return {
        isValid: false,
        message: `دستور نامعتبر در خط: "${line}". ساختار صحیح: variable_name = value`,
        extractedVariables: vars
      };
    }

    return {
      isValid: true,
      message: 'کد با موفقیت در محیط پایتون اجرا شد! 🎉',
      extractedVariables: vars,
      evaluatedOutput: logs.join('\n')
    };

  } catch (err: any) {
    return {
      isValid: false,
      message: `خطا در اجرای کد: ${err.message || 'مشکل در ساختار پایتون'}`,
      extractedVariables: vars
    };
  }
}

function evaluateExpression(exprStr: string, vars: Record<string, any>): any {
  // String literal
  if ((exprStr.startsWith('"') && exprStr.endsWith('"')) || (exprStr.startsWith("'") && exprStr.endsWith("'"))) {
    return exprStr.slice(1, -1);
  }

  // Boolean literal
  if (exprStr === 'True') return true;
  if (exprStr === 'False') return false;

  // Number literal
  if (!isNaN(Number(exprStr))) {
    return Number(exprStr);
  }

  // Existing variable reference
  if (exprStr in vars) {
    return vars[exprStr];
  }

  // Simple arithmetic with existing variables and numbers (e.g., damage + 250 or energy + 50)
  if (exprStr.includes('+')) {
    const parts = exprStr.split('+').map(p => p.trim());
    let total = 0;
    for (const part of parts) {
      if (!isNaN(Number(part))) {
        total += Number(part);
      } else if (part in vars && typeof vars[part] === 'number') {
        total += vars[part];
      } else {
        throw new Error(`متغیر یا عدد "${part}" پیدا نشد.`);
      }
    }
    return total;
  }

  if (exprStr.includes('-')) {
    const parts = exprStr.split('-').map(p => p.trim());
    let total = parts[0] in vars ? Number(vars[parts[0]]) : Number(parts[0]);
    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      const val = part in vars ? Number(vars[part]) : Number(part);
      total -= val;
    }
    return total;
  }

  throw new Error(`مقدار "${exprStr}" تعریف نشده است.`);
}

export function detectDataType(val: any): DataType {
  if (typeof val === 'boolean') return 'boolean';
  if (typeof val === 'number') {
    return Number.isInteger(val) ? 'integer' : 'float';
  }
  return 'string';
}
