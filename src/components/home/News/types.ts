
export type NewsCategory = {
    label: string;
    href: string;
  };
  
  export type NewsFeature = {
    dateLabel: string;
    title: string;
    image: string;
    imageAlt: string;
    readLabel: string;
    href: string;
  };
  
  export type NewsItem = {
    category: string;
    title: string;
    image: string;
    imageAlt: string;
    href: string;
  };
  
  export type NewsContent = {
    title: string;
    description: string;
    categories: NewsCategory[];
    feature: NewsFeature;
    items: NewsItem[];
    viewAllLabel: string;
    viewAllHref: string;
  };
  