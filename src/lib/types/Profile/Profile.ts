export interface ProfileDataInterface {
  me: {
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    profile_picture: string;
    preferred_languages: string[];
    name?: string;
    firstName?: string; // used in SideBar.tsx
  };
  in_progress_orders: any[];
}
