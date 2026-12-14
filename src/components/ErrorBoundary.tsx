import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('CLISHQ ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#49332E] text-[#FAF6F2] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FAF6F2] text-[#000000] atelier-frame rounded-2xl p-8 text-center shadow-2xl">
            <h2 className="text-2xl font-pixel text-[#49332E] mb-3">
              A quiet pause in the atelier
            </h2>
            <p className="text-sm text-[#000000]/80 leading-relaxed mb-6">
              Something unexpected ruffled the silk. Please reload to return to CLISHQ.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#49332E] text-[#FAF6F2] chrome-ring text-sm font-medium rounded-full hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer"
            >
              Return to Boutique
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
