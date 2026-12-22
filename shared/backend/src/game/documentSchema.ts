
import type {
  PublicGameDocument,
  InkColor
} from "../../../shared/types";

export type FragmentVisibility =
  | "visible"
  | "missing"
  | "shredded";

export interface DocumentFragment {
  fragmentId: string;
  text: string;
  order: number;
  visibility: FragmentVisibility;
  damageType?: "tear" | "shred";
}

export type GroundTruthCondition =
  | {
      type: "field_required";
      fieldId: string;
    }
  | {
      type: "field_value";
      fieldId: string;
      acceptedValues: string[];
    }
  | {
      type: "signature_required";
      fieldId: string;
    }
  | {
      type: "ink_color";
      fieldId: string;
      allowedColors: InkColor[];
    }
  | {
      type: "checkbox_required";
      fieldId: string;
    }
  | {
      type: "conditional";
      ifFieldId: string;
      equals: string;
      then: GroundTruthCondition[];
    };

export interface HiddenCondition {
  conditionId: string;
  sourceFragmentId: string;
  condition: GroundTruthCondition;
}

export interface DocumentTruth {
  documentId: string;

  originalText: string;

  correctAnswers: Record<string, string>;

  conditions: GroundTruthCondition[];

  hiddenConditions: HiddenCondition[];

  fragments: DocumentFragment[];

  expectedSignatures: string[];

  expectedInkColors: Record<
    string,
    InkColor[]
  >;

  integrityHash: string;
}

export interface StoredDocument {
  publicDocument: PublicGameDocument;

  truth: DocumentTruth;

  createdAt: number;

  generationVersion: number;
}

export interface DocumentSubmission {
  documentId: string;

  filledFields: Record<
    string,
    string | boolean
  >;

  signatures: string[];

  inkSelections: Record<
    string,
    InkColor
  >;
}
