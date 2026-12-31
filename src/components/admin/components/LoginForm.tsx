import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { loginAdmin } from "@/services/admin";

interface LoginFormProps {
  onSuccess: () => Promise<void>;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await loginAdmin(email, password);
      setPassword("");
      await onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-center">
      <form onSubmit={handleSubmit} className="admin-login">
        <div className="admin-login-head">
          <span className="icon-control" aria-hidden="true">
            <Lock size={18} />
          </span>
          <div>
            <h1>Acceso Privado</h1>
            <p>Firebase Auth · Proyectos</p>
          </div>
        </div>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Correo electrónico"
          autoComplete="username"
          autoFocus
          required
          className="admin-input"
        />

        <div className="admin-password-wrap">
          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            autoComplete="current-password"
            required
            className="admin-input"
          />
          <button
            type="button"
            onClick={() => setShowPass((v) => !v)}
            aria-label="Mostrar u ocultar contraseña"
            className="admin-eye"
          >
            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {error && (
          <p className="admin-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="button primary">
          {loading ? "Verificando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
