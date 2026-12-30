import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  declare props: Readonly<Props>;

  public state: State = {
    hasError: false,
    errorMessage: ''
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.'
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#D6E0EA] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-gray-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-[#EE2B47] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold text-[#1E1E1E]">Something went wrong</h1>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              We hit an unexpected issue while loading A Lodge Zambia. Please refresh the page to continue.
            </p>
            <button
              onClick={this.handleReload}
              className="bg-[#1E1E1E] hover:bg-black text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full inline-flex items-center space-x-2 transition-all shadow-md cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#EE2B47]" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
