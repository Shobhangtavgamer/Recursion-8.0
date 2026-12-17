import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BrandCrest } from '../../assets/sigils/BrandCrest';
import { Button } from './Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info.componentStack);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen bg-[#070709] text-[#F2ECE1] flex flex-col items-center justify-center px-6 text-center"
        >
          <BrandCrest size={52} className="mb-6" />
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8A45D] mb-2">
            Citadel Signal Interrupted
          </p>
          <h1 className="font-display text-2xl sm:text-3xl tracking-[0.06em] uppercase mb-3">
            Something Unexpected Occurred
          </h1>
          <p className="text-[#BEB6A7] max-w-md mb-8 text-sm leading-relaxed">
            A display module encountered an error. Reload the page to restore the realm interface.
          </p>
          <Button variant="primary" onClick={this.handleReload}>
            Restore Citadel
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
