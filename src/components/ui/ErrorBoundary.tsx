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
          className="min-h-screen bg-[#050505] text-[#F5F5F5] flex flex-col items-center justify-center px-6 text-center"
        >
          <BrandCrest size={52} className="mb-6" />
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#BDBDBD] mb-2">
            Citadel Signal Interrupted
          </p>
          <h1 className="font-display text-2xl sm:text-3xl tracking-[0.06em] uppercase mb-3">
            Something Unexpected Occurred
          </h1>
          <p className="text-[#A3A3A3] max-w-md mb-8 text-sm leading-relaxed">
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
