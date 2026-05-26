/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CodeBlockProps {
  language: string;
  code: string;
  filename?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  type: 'brain' | 'memory' | 'tool' | 'input' | 'output' | 'system' | 'step';
  description?: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CustomDiagram {
  title: string;
  type: 'flow' | 'comparison' | 'hierarchy' | 'timeline' | 'grid';
  nodes?: DiagramNode[];
  edges?: DiagramEdge[];
  comparisonRows?: {
    feature: string;
    col1Label: string;
    col1Value: string | boolean;
    col2Label: string;
    col2Value: string | boolean;
  }[];
  steps?: {
    num: number;
    title: string;
    desc: string;
  }[];
}

export interface ActionableStep {
  task: string;
  description: string;
  completed: boolean;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle?: string;
  icon: string;
  sections: {
    title: string;
    content: string[];
    callout?: {
      type: 'info' | 'warning' | 'success' | 'tip';
      title: string;
      text: string;
    };
    diagram?: CustomDiagram;
    code?: CodeBlockProps;
    illustrationId?: 'cover' | 'architecture' | 'team';
  }[];
  actionableSteps: ActionableStep[];
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}
