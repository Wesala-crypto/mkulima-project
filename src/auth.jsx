
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect
} from 'react';

const Ctx = createContext(null);
const API = 'http://localhost:5000/api/auth';
const SESSION = 'mk_session';

// Save the authenticated user in a consistent frontend format
const formatUser = (user) => ({
  id: user.id || user._id,
  name: user.fullName || user.name,
  fullName: user.fullName || user.name,
  email: user.email,
  phone: user.phone,
  county: user.county || '',
  farmName: user.farmName || '',
  produce: user.produce || '',
  role: user.role
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Restore the login session when the website opens
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem(SESSION);

      if (!token) return;

      try {
        const response = await fetch(`${API}/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!response.ok) {
          localStorage.removeItem(SESSION);
          return;
        }

        const data = await response.json();
        setUser(formatUser(data.user));

      } catch (error) {
        console.error('Session restoration failed:', error);
      }
    };

    restoreSession();
  }, []);

  // REGISTER A NEW FARMER
  const signup = useCallback(async (f) => {
    try {
      const response = await fetch(`${API}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: f.name,
          email: f.email,
          phone: f.phone,
          county: f.county,
          farmName: f.farmName || '',
          produce: f.produce || '',
          password: f.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          error: data.message || 'Registration failed.'
        };
      }

      localStorage.setItem(SESSION, data.token);
      setUser(formatUser(data.user));

      return { ok: true };

    } catch (error) {
      return {
        ok: false,
        error: 'Unable to connect to the server. Please try again.'
      };
    }
  }, []);

  // LOGIN EXISTING USER
  const login = useCallback(async (email, password) => {
    try {
      const response = await fetch(`${API}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          ok: false,
          error: data.message || 'Login failed.'
        };
      }

      localStorage.setItem(SESSION, data.token);
      setUser(formatUser(data.user));

      return { ok: true };

    } catch (error) {
      return {
        ok: false,
        error: 'Unable to connect to the server. Please try again.'
      };
    }
  }, []);

  // LOG OUT
  const logout = useCallback(() => {
    localStorage.removeItem(SESSION);
    setUser(null);
  }, []);

  return (
    <Ctx.Provider value={{ user, signup, login, logout }}>
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);
