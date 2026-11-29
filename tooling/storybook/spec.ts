/** Every story meta sets parameters.spec. `null` means the spec file or its version is not in the repo yet (see SPEC_MAP.md). */
export interface SpecParameter {
  /** Repo path of the spec, under specs/<system>/. */
  source: string | null;
  /** Version or date stated on the spec. */
  version: string | null;
}
