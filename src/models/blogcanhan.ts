import { The, BaiViet, TacGia } from "@/services/BlogCaNhan/mockData";
import { Tags, Articles, Profile, StorageKeys } from "@/services/BlogCaNhan/mockData";

export const getBlogData = () => {
  if (!localStorage.getItem(StorageKeys.TAGS)) {
    localStorage.setItem(StorageKeys.TAGS, JSON.stringify(Tags));
  }
  if (!localStorage.getItem(StorageKeys.ARTICLES)) {
    localStorage.setItem(StorageKeys.ARTICLES, JSON.stringify(Articles));
  }
  if (!localStorage.getItem(StorageKeys.PROFILE)) {
    localStorage.setItem(StorageKeys.PROFILE, JSON.stringify(Profile));
  }
};

export const getTags = (): The[] => {
  return JSON.parse(localStorage.getItem(StorageKeys.TAGS) || '[]');
};

export const saveTags = (tags: The[]) => {
  localStorage.setItem(StorageKeys.TAGS, JSON.stringify(tags));
};

export const getArticles = (): BaiViet[] => {
  return JSON.parse(localStorage.getItem(StorageKeys.ARTICLES) || '[]');
};

export const saveArticles = (articles: BaiViet[]) => {
  localStorage.setItem(StorageKeys.ARTICLES, JSON.stringify(articles));
};

export const getProfile = (): TacGia => {
  return JSON.parse(localStorage.getItem(StorageKeys.PROFILE) || JSON.stringify(Profile));
};

export const saveProfile = (profile: TacGia) => {
  localStorage.setItem(StorageKeys.PROFILE, JSON.stringify(profile));
};


export const getArticlesWithTags = () => {
  const articles = getArticles();
  const tags = getTags();

  return articles.map(a => {
    const articleTags = a.tagIds.map(id => tags.find(t => t.id === id)).filter(Boolean) as The[];
    return {
      ...a,
      tagsObj: articleTags
    };
  });
};