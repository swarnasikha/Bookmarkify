export type Bookmark = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  is_public: boolean;
  created_at: string;
};

export type Profile = {
  id: string;
  handle: string;
  email: string;
  created_at: string;
};
