export interface VariableAsociation {
  type: 'VariableAsociation'
  variableName: string
}

export interface StringLiteral {
  type: 'StringLiteral'
  value: string
}

export interface NumericLiteral {
  type: 'NumericLiteral'
  value: number
}

export interface BooleanLiteral {
  type: 'BooleanLiteral'
  value: boolean
}

export interface VariableDeclaration {
  type: 'VariableDeclaration'
  identifier: string
  initializer: Initializer | undefined
}

export type Initializer = VariableAsociation | StringLiteral | NumericLiteral | BooleanLiteral
export type Node = VariableDeclaration

export type AST = Node[]
