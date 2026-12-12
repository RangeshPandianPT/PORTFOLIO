export interface OpenSourceContribution {
  id: string;
  index: string;
  project: string;
  prTitle: string;
  reference: string;
  branch: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  repoUrl: string;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: "jupyterlab-search-cell-count",
    index: "OSC_01",
    project: "JupyterLab",
    prTitle: "fix: correct selected cell count in search filters",
    reference: "jupyter/notebook#8015",
    branch: "fix-search-selected-cell-count",
    summary:
      "Fixed NotebookSearchProvider reporting an incorrect selected-cell count when Search and Replace is opened after multiple notebook cells have already been selected.",
    highlights: [
      "Synchronously initializes _selectedCells from the notebook's current selection state in the NotebookSearchProvider constructor",
      "Ensures the Search Filters pane displays the accurate selected-cell count immediately on open",
      "Added a regression test verifying Search in 2 Selected Cells",
    ],
    technologies: ["TypeScript", "JupyterLab", "NotebookSearchProvider", "Regression Testing"],
    repoUrl: "https://github.com/jupyterlab/jupyterlab",
  },
  {
    id: "pytorch-ignite-metric-state",
    index: "OSC_02",
    project: "PyTorch Ignite",
    prTitle: "fix: loading list-backed metric state on checkpoint resume",
    reference: "pytorch/ignite#3846",
    branch: "fix-list-metric-state",
    summary:
      "Addressed load_state_dict failures for metrics that accumulate inputs into _predictions and _targets lists, restoring compatibility with the training resume workflow.",
    highlights: [
      "Resolves Metric._load_state_dict_per_rank list-length mismatch during checkpoint resume after reset()",
      "Restores state_dict() loading across EpochMetric subclasses, GeometricMeanRelativeAbsoluteError, and CohenKappa",
      "Preserves accumulated metric state cleanly across multi-epoch training checkpoints",
    ],
    technologies: ["Python", "PyTorch", "PyTorch Ignite", "Metrics & Checkpointing"],
    repoUrl: "https://github.com/pytorch/ignite",
  },
];
