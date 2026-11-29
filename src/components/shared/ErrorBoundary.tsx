"use client";

import { Component, type ErrorInfo, type JSX, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

export interface SectionErrorBoundaryProps {
  readonly children: ReactNode;
  readonly sectionName?: string;
}

interface SectionErrorBoundaryState {
  readonly hasError: boolean;
}

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  public constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(`[PIXELS Boundary // ${this.props.sectionName ?? "Module"}]`, error, info);
  }

  private readonly handleReset = (): void => {
    this.setState({ hasError: false });
  };

  public render(): JSX.Element | ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="border border-[#1C1C1C] bg-[#F4F4F2] p-6 font-mono text-xs text-[#1C1C1C]"
        >
          <p className="font-bold uppercase">
            MODULE FAULT // {this.props.sectionName ?? "INTERACTIVE ISLAND"}
          </p>
          <p className="mt-2 text-[#1C1C1C]/75">
            Component isolated safely. Primary studio systems remain operational.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="terracotta"
              size="sm"
              chamfer
              technicalCorners
              onClick={this.handleReset}
            >
              RELOAD MODULE
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
