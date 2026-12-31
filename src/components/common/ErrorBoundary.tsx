import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {};

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => this.setState({ error: undefined });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <main className="error-screen" role="alert">
        <AlertCircle size={56} aria-hidden="true" />
        <h1>Ups! Algo salió mal:c</h1>
        <p>
          Ha ocurrido un error inesperado. Por favor, intenta recargar la
          página.
        </p>
        <details>
          <summary>detalles del error</summary>
          <pre>{error.message}</pre>
        </details>
        <div className="actions">
          <button className="button primary" onClick={this.handleReset}>
            <RefreshCw size={16} />
            Reintentar
          </button>
          <button
            className="button secondary"
            onClick={() => window.location.reload()}
          >
            Recargar página
          </button>
        </div>
      </main>
    );
  }
}
