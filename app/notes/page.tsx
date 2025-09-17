import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import fetchNotes from "@/lib/api";
import NoteClient from "./Notes.client";

const debouncedSearch = "";
const page = 1;

const NoteDetails = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["noteHubKey", debouncedSearch, page],
    queryFn: () => fetchNotes(debouncedSearch, page),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteClient />
    </HydrationBoundary>
  );
};

export default NoteDetails;
