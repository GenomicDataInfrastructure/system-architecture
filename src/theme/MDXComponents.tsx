import MDXComponents from '@theme-original/MDXComponents';
import GovRef from '@site/src/components/GovRef';
import InShort from '@site/src/components/InShort';
import Cite from '@site/src/components/Cite';
import Diagram from '@site/src/components/Diagram';
import Acronym, {AcronymTable} from '@site/src/components/Acronym';
import Requirements, {
  RetiredRequirements,
  RetiredScenarios,
  QualityGoals,
  QualityGoalTests,
  QualityTree,
  QualityScenarios,
} from '@site/src/components/Requirements';
import {TraceabilityMatrix, DocumentStatus, SourceRegister, WritingOrder, OpenPointPages} from '@site/src/components/Tables';

// Components available in every .md/.mdx page without an import.
export default {
  ...MDXComponents,
  GovRef,
  InShort,
  Cite,
  Diagram,
  Acronym,
  AcronymTable,
  TraceabilityMatrix,
  DocumentStatus,
  SourceRegister,
  WritingOrder,
  OpenPointPages,
  Requirements,
  RetiredRequirements,
  RetiredScenarios,
  QualityGoals,
  QualityGoalTests,
  QualityTree,
  QualityScenarios,
};
