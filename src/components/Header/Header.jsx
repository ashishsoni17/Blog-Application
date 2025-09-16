import { Container, Logo, LogoutBtn } from "../index.js";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];

  return (
    <header className="w-full py-1 md:py-3 bg-slate-100 shadow-md">
      <Container>
        <nav className="px-1 md:px-6 py-2 flex justify-between items-center">
          <div className="mr-1 md:mr-6">
            <Link to="/">
              <Logo />
            </Link>
          </div>
          <ul className="flex ml-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.slug;

              return item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className={`${
                      isActive ? "bg-sky-300 md:text-md text-slate-600" : ""
                    } inline-bock px-3 md:px-6  py-2 duration-200 text-slate-600 hover:text-sky-400 rounded-lg`}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null;
            })}

            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
