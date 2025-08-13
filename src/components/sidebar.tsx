import logo from "../Assets/short-removebg-preview.png";
import { useNavigate } from "@tanstack/react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartBar, faFolderBlank, faGear, faGlobe, faHouse, faLink, faPager, faQrcode } from "@fortawesome/free-solid-svg-icons";

const SidebarLink = ({
  label,
  onClick,
  icon,
}: {
  label: string;
  onClick?: () => void;
  icon?: any;
}) => (
  <a
    href="#"
    className="px-3 py-2 rounded hover:bg-gray-100 flex items-center gap-3"
    onClick={onClick}
  >
    {icon && <FontAwesomeIcon icon={icon} className="w-4 h-4" />}
    {label}
  </a>
);

export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <aside className="w-64 bg-white border-r p-6 flex flex-col items-center">
      <div className="mb-8 w-full flex justify-center">
        <img src={logo} alt="App Logo" className="h-20 w-auto object-contain" />
      </div>
      <nav className="w-full space-y-2">
        {[
          { label: "Home", icon: faHouse },
          { label: "Links", icon: faLink },
          { label: "QR Codes", icon: faQrcode },
          { label: "Pages", icon: faPager },
          { label: "Analytics", icon: faChartBar },
          { label: "Campaigns", icon: faFolderBlank  },
          { label: "Custom domains", icon: faGlobe },
          { label: "Settings", icon: faGear },
        ].map((item) => (
          <SidebarLink
            key={item.label}
            label={item.label}
            icon={item.icon}
            onClick={
              item.label === "Links"
                ? () => navigate({ to: "/links" })
                : item.label === "Home"
                ? () => navigate({ to: "/" })
                : item.label === "QR Codes"
                ? () => navigate({ to: "/qrLink" })
                : item.label === "Pages"
                ? () => navigate({ to: "/pages" })
                : item.label === "Analytics"
                ? () => navigate({ to: "/analytics" })
                : item.label === "Campaigns"
                ? () => navigate({ to: "/campaigns" })
                : item.label === "Custom domains"
                ? () => navigate({ to: "/customdomin" })
                : item.label === "Settings"
                ? () => navigate({ to: "/setting" })
                : undefined
            }
          />
        ))}
      </nav>
    </aside>
  );
}
