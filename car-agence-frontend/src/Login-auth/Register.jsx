
import { Link, useNavigate } from "react-router-dom";
import '../styles/register.css'
import { useState } from "react";
import axiosClient from "../Contextt/axiosClient";
import { useStateContext } from "../Contextt/ContexteProvide";

const Register = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser, setToken } = useStateContext();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    telephone: '',
    email: '',
    password: ''
  });


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!firstname || !lastname || !telephone || !email || !password) {
      setError('All fields are required');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    const payload = {
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      telephone: telephone.trim(),
      email: email.toLowerCase().trim(),
      password: password
    };

    try {
      const { data } = await axiosClient.post("/signup", payload);
      setUser(data.user);
      setToken(data.token);
      navigate("/cars");
    } catch (err) {
      if (err.response?.data?.errors) {
        // Handle Laravel validation errors
        const errors = Object.values(err.response.data.errors).flat();
        setError(errors.join(', '));
      } else {
        setError(err.response?.data?.message || "Registration failed. Please try again.");
      }
    }
  };

  return (
    <section className="register-section">
      <div className="container mx-auto">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="register-container">
              <div className="register-title">Inscrit</div>
              {error && <div className="register-error-message">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    value={firstname}
                    onChange={(e) => setFirstname(e.target.value)}
                    placeholder="Prenom"
                    className="register-input"
                    required
                  />
                </div>

                <div>
                  <input
                    type="text"
                    value={lastname}
                    onChange={(e) => setLastname(e.target.value)}
                    placeholder="Nom"
                    className="register-input"
                    required
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="Telephone"
                    className="register-input"
                    required
                  />
                </div>

                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="register-input"
                    required
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de Pass"
                    className="register-input"
                    required
                    minLength="8"
                  />
                </div>

                <div style={{ marginTop: "2rem" }}>
                  <button type="submit" className="register-button">
                    Inscrit
                  </button>
                </div>
              </form>

              <p className="register-link">
                Vous avez un compte ?{" "}
                <Link to="/login" className="register-login-link">
                  Se Connecter
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
