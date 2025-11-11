import { useLanguage } from "../../contexts/LanguageContext";

const Loading = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-solid border-blue-600 border-r-transparent mb-4"></div>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {t("common.loading")}
        </p>
      </div>
    </div>
  );
};

export default Loading;
