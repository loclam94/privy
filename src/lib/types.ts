export type CategoryName = 'Technology' | 'Sports' | 'World News' | 'Business';

export type Article = {
  id: string;
  title: string;
  category: CategoryName;
  author: string;
  publicationDate: string;
  imageUrl: string;
  imageHint: string;
  content: string;
};
