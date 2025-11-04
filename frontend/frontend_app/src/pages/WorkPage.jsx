import { useState, useEffect } from "react";
import { getBlogs, getKeywordInfo } from "@/services/apiBlog";
import { Input } from "@/components/ui/input";
import BlogContainer from "@/ui_components/BlogContainer";
import PagePagination from "../ui_components/PagePagination";
import { useQuery, keepPreviousData } from "@tanstack/react-query";


/**
 * 
 * @returns 
 */
const WorkPage = () => {

  const [page, setPage] = useState(1);
  const numOfBlogsPerPage = 6;

  //================================================
  const { isPending, isError, error, data } = useQuery({
    queryKey: ["blogs", page],
    queryFn: () => getBlogs(page),
    placeholderData: keepPreviousData,
  });

  //================================================
  const blogs = data?.results || [];
  
  //================================================
  // Search state
  const [keyword, setKeyword] = useState('');
  const [works, setWorks] = useState([]);

  //================================================
  // Keep works synced with latest paginated blogs (when not searching)
  useEffect(() => {

    // Only reset when not actively filtering
    if (!keyword.trim()) setWorks(blogs);

  }, [blogs, keyword]);

  //================================================
  const handleSearch = async () => {

    const term = keyword.trim();

    if (!term) {
      // Empty search behaves like Clear
      setWorks(blogs);
      setPage(1);
      return;
    }

    const results = await getKeywordInfo(term);
    setWorks(results || []);

    setPage(1); // optional: show from first page after search
  };

  //================================================
  const handleClear = () => {
    setKeyword('');
    setWorks(blogs); // show all current page blogs again
    setPage(1);      // optional: jump back to page 1
  };

  //================================================
  const numOfPages = Math.ceil(data?.count / numOfBlogsPerPage);

  //================================================
  function handleSetPage(val)
  {
    setPage(val);
  }

  //================================================
  function increasePageValue()
  {
    setPage((curr) => curr + 1);
  }

  //================================================
  function decreasePageValue()
  {
    setPage((curr) => curr - 1);
  }

  
  //================================================
  return (
    <>
      <div className="md:px-16 px-8 py-6 flex flex-col mx-auto my-9 items-center gap-4 w-full rounded-lg bg-[#FFFFFF]">
        <div className="flex flex-col gap-2 justify-center items-center mb-2">
          <h3 className="font-semibold text-2xl">Keyword Search</h3>
        </div>

        <div className="flex flex-col w-full gap-2 justify-center items-center mb-2">
          <Input
            type="text"
            value={keyword}
            id="keyword"
            placeholder="Enter keyword...."
            className="border-2 border-[#081E3F] focus:outline-0 h-[40px]"
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="w-full flex items-center justify-center my-4">
          <button
            className="border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white font-medium w-[200px] mr-2 py-3 px-2 rounded-md flex-row items-center justify-center gap-2"
            onClick={handleSearch}
          >
            Search
          </button>

          <button
            className="border hover:border-[#081E3F] hover:bg-white hover:text-[#081E3F] bg-[#081E3F] text-white font-medium w-[200px] mr-2 py-3 px-2 rounded-md flex-row items-center justify-center gap-2"
            onClick={handleClear} 
          >
            Clear
          </button>
        </div>
      </div>

      <BlogContainer isPending={isPending} blogs={works} title="All Works" />

      <PagePagination
        increasePageValue={increasePageValue}
        decreasePageValue={decreasePageValue}
        page={page}
        numOfPages={numOfPages}
        handleSetPage={handleSetPage}
      />
    </>
  );
};


export default WorkPage;


