import nodeIcon from "../assets/tech-icons/nodedotjs.svg";
import wordpressIcon from "../assets/tech-icons/wordpress.svg";
import reactIcon from "../assets/tech-icons/react.svg";
import shopifyIcon from "../assets/tech-icons/shopify.svg";
import pythonIcon from "../assets/tech-icons/python.svg";
import phpIcon from "../assets/tech-icons/php.svg";
import mysqlIcon from "../assets/tech-icons/mysql.svg";
import javaIcon from "../assets/tech-icons/openjdk.svg";
import javascriptIcon from "../assets/tech-icons/javascript.svg";
import angularIcon from "../assets/tech-icons/angular.svg";
import firebaseIcon from "../assets/tech-icons/firebase.svg";
import figmaIcon from "../assets/tech-icons/figma.svg";
import gitIcon from "../assets/tech-icons/git.svg";
import googleCloudIcon from "../assets/tech-icons/googlecloud.svg";

// Single source of truth for the tech stack — reused by the Services page's
// full grid and the About page's condensed strip, so the list never drifts
// between the two.
export const TECHNOLOGIES = [
  { name: "Node.js", key: "nodedotjs", image: nodeIcon },
  { name: "WordPress", key: "wordpress", image: wordpressIcon },
  { name: "React", key: "react", image: reactIcon },
  { name: "Shopify", key: "shopify", image: shopifyIcon },
  { name: "Python", key: "python", image: pythonIcon },
  { name: "PHP", key: "php", image: phpIcon },
  { name: "MySQL", key: "mysql", image: mysqlIcon },
  { name: "Java", key: "openjdk", image: javaIcon },
  { name: "JavaScript", key: "javascript", image: javascriptIcon },
  { name: "Angular", key: "angular", image: angularIcon },
  { name: "Azure", key: "azure", image: "/azure-icon.svg" },
  { name: "Firebase", key: "firebase", image: firebaseIcon },
  { name: "Figma", key: "figma", image: figmaIcon },
  { name: "Git", key: "git", image: gitIcon },
  { name: "Google Cloud", key: "googlecloud", image: googleCloudIcon },
];
