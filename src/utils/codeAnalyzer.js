import * as esprima from 'esprima'

export function analyzeCode(code, language) {
  if (!code.trim()) {
    throw new Error('Code khali hai! Kuch code likho.')
  }

  if (language === 'javascript') {
    return analyzeJavaScript(code)
  } else if (language === 'python') {
    return analyzePython(code)
  } else {
    throw new Error(`${language} abhi support nahi hai. JavaScript ya Python use karo.`)
  }
}

function analyzeJavaScript(code) {
  try {
    const ast = esprima.parseScript(code, { loc: true, range: true })
    const elements = []
    let nodeId = 0

    function traverse(node, parent = null) {
      if (!node) return null

      switch (node.type) {
        case 'FunctionDeclaration':
          const funcId = `node${nodeId++}`
          elements.push({
            id: funcId,
            type: 'function',
            content: `function ${node.id.name}()`,
            codeLines: [node.loc.start.line, node.loc.end.line]
          })
          
          if (node.body && node.body.body) {
            node.body.body.forEach(stmt => traverse(stmt, funcId))
          }
          return funcId

        case 'VariableDeclaration':
          const varId = `node${nodeId++}`
          const varNames = node.declarations.map(d => d.id.name).join(', ')
          elements.push({
            id: varId,
            type: 'process',
            content: `${node.kind} ${varNames}`,
            codeLines: [node.loc.start.line]
          })
          return varId

        case 'IfStatement':
          const ifId = `node${nodeId++}`
          const condition = code.substring(node.test.range[0], node.test.range[1])
          elements.push({
            id: ifId,
            type: 'decision',
            content: condition,
            codeLines: [node.loc.start.line]
          })
          
          traverse(node.consequent, ifId)
          if (node.alternate) {
            traverse(node.alternate, ifId)
          }
          return ifId

        case 'ForStatement':
        case 'WhileStatement':
          const loopId = `node${nodeId++}`
          const loopType = node.type === 'ForStatement' ? 'for loop' : 'while loop'
          elements.push({
            id: loopId,
            type: 'loop',
            content: loopType,
            codeLines: [node.loc.start.line]
          })
          
          traverse(node.body, loopId)
          return loopId

        case 'ReturnStatement':
          const retId = `node${nodeId++}`
          elements.push({
            id: retId,
            type: 'process',
            content: 'return',
            codeLines: [node.loc.start.line]
          })
          return retId

        case 'BlockStatement':
          node.body.forEach(stmt => traverse(stmt, parent))
          break

        case 'ExpressionStatement':
          if (node.expression.type === 'AssignmentExpression') {
            const assignId = `node${nodeId++}`
            elements.push({
              id: assignId,
              type: 'process',
              content: 'assignment',
              codeLines: [node.loc.start.line]
            })
            return assignId
          }
          break
      }
    }

    traverse(ast)

    return {
      elements,
      mermaidSyntax: generateMermaidSyntax(elements)
    }
  } catch (error) {
    throw new Error(`Code mein error hai: ${error.message}`)
  }
}

function analyzePython(code) {
  // Simple Python analysis (basic pattern matching)
  const lines = code.split('\n')
  const elements = []
  let nodeId = 0

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return

    if (trimmed.startsWith('def ')) {
      elements.push({
        id: `node${nodeId++}`,
        type: 'function',
        content: trimmed.split('(')[0],
        codeLines: [index + 1]
      })
    } else if (trimmed.startsWith('if ') || trimmed.includes(' if ')) {
      elements.push({
        id: `node${nodeId++}`,
        type: 'decision',
        content: trimmed.replace(':', ''),
        codeLines: [index + 1]
      })
    } else if (trimmed.startsWith('for ') || trimmed.startsWith('while ')) {
      elements.push({
        id: `node${nodeId++}`,
        type: 'loop',
        content: trimmed.replace(':', ''),
        codeLines: [index + 1]
      })
    } else if (trimmed.startsWith('return ')) {
      elements.push({
        id: `node${nodeId++}`,
        type: 'process',
        content: 'return',
        codeLines: [index + 1]
      })
    } else if (trimmed.includes('=')) {
      elements.push({
        id: `node${nodeId++}`,
        type: 'process',
        content: trimmed.split('=')[0].trim(),
        codeLines: [index + 1]
      })
    }
  })

  return {
    elements,
    mermaidSyntax: generateMermaidSyntax(elements)
  }
}

function generateMermaidSyntax(elements) {
  if (elements.length === 0) {
    return 'graph TD\n  Start[Start] --> End[End]'
  }

  let syntax = 'graph TD\n'
  syntax += '  Start([Start])\n'

  elements.forEach((element, index) => {
    const shape = getShape(element.type)
    const label = element.content.replace(/"/g, "'")
    syntax += `  ${element.id}${shape[0]}"${label}"${shape[1]}\n`
  })

  syntax += '  End([End])\n'
  syntax += `  Start --> ${elements[0].id}\n`

  for (let i = 0; i < elements.length - 1; i++) {
    syntax += `  ${elements[i].id} --> ${elements[i + 1].id}\n`
  }

  syntax += `  ${elements[elements.length - 1].id} --> End\n`

  return syntax
}

function getShape(type) {
  switch (type) {
    case 'decision':
      return ['{', '}']
    case 'function':
      return ['[[', ']]']
    case 'loop':
      return ['[/', '/]']
    default:
      return ['[', ']']
  }
}
