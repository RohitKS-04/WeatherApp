import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex items-center justify-center p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 text-white">
                    <h2 className="text-xl font-bold">Something went wrong.</h2>
                    <button
                        onClick={() => window.location.reload()}
                        className="ml-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm"
                    >
                        Reload
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
