import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { fetchWrapper } from "@/utils/fetchWrapper";
import { CatalogManga } from "@/types/dbSchema";
import { mapScraperManga } from "@/utils/mapScraperManga";

interface MangaCatalogState {
  items: CatalogManga[];
  requestedAmount: number;
  increment: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  platform: string;
  pageType: string;
}

const initialState: MangaCatalogState = {
  items: [],
  requestedAmount: 20,
  increment: 20,
  loading: false,
  error: null,
  hasMore: true,
  platform: "weebcentral",
  pageType: "popular",
};

export const fetchCatalogMangas = createAsyncThunk<
  { mangas: CatalogManga[]; hasMore: boolean },
  void,
  { state: any }
>("catalog/fetchMangas", async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState().mangaCatalog;

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/scrape`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform: state.platform,
        pageType: state.pageType,
        numberOfItems: state.requestedAmount,
      }),
    });

    if (!response.ok) {
      throw new Error("Scraper request failed");
    }

    const json = await response.json();

    const mangas = json.data.map((raw: any) =>
      mapScraperManga(raw, json.platform)
    );

    return {
      mangas,
      hasMore: json.count === state.requestedAmount,
    };
  } catch (err: any) {
    return rejectWithValue(err.message);
  }
});

const mangaCatalogSlice = createSlice({
  name: "mangaCatalog",
  initialState,
  reducers: {
    loadMore(state) {
      state.requestedAmount += state.increment;
    },
    setSource(
      state,
      action: PayloadAction<{ platform: string; pageType: string }>
    ) {
      state.platform = action.payload.platform;
      state.pageType = action.payload.pageType;
      state.items = [];
      state.requestedAmount = state.increment;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalogMangas.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCatalogMangas.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.mangas;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(fetchCatalogMangas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { loadMore, setSource } = mangaCatalogSlice.actions;
export default mangaCatalogSlice.reducer;
