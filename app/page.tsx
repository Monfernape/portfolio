import profileData from "../public/content/profileData.json";
import Profile from "./Profile";

export default function Home() {
  return <Profile cv={profileData} />;
}
