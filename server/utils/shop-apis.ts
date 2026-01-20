// Using Nuxt's built-in $fetch instead of axios

// Normalize status values to universal format
function normalizeStatus(status: string): string {
  if (!status) return 'UNKNOWN';
  
  const normalizedStatus = status.toLowerCase();
  
  switch (normalizedStatus) {
    case 'on_sale':
    case 'available':
    case 'active':
      return 'AVAILABLE';
    case 'sold':
    case 'sold_out':
      return 'SOLD';
    case 'cancelled':
    case 'canceled':
      return 'CANCELLED';
    case 'in_progress':
    case 'pending':
      return 'IN_PROGRESS';
    case 'unavailable':
    case 'disabled':
      return 'UNAVAILABLE';
    case 'completed':
    case 'finished':
      return 'COMPLETED';
    default:
      return 'UNKNOWN';
  }
}

// Yahoo Auction API functions
export async function searchYahooAuction(params: {
  query: string
  sort?: string
  order?: string
  priceMax?: number
  priceMin?: number
  buyNowPriceMin?: number
  buyNowPriceMax?: number
  offset?: number
  limit?: number
  // Item condition filters
  itemConditions?: string[]
  // Shipping filters
  isFreeShipping?: boolean
  // Item attributes
  isNewArrival?: boolean
  isFeatured?: boolean
  hasImage?: boolean
  isFixedPrice?: boolean
  hasBuyNowPrice?: boolean
  // Search target
  searchTarget?: 'TITLE_ONLY' | 'TITLE_AND_DESCRIPTION' | 'NGRAM'
  // Adult content
  adultOk?: boolean
}) {
  const sortOptions: Record<string, string> = {
    "recommended": "RANKING",
    "new": "FIRST_START_TIME",
    "price": "PRICE",
    "highestPrice": "PRICE",
    "bids": "BID_COUNT",
    "lowestBids": "BID_COUNT",
    "time": "END_TIME",
    "longestTimeRemaining": "END_TIME",
    "buyPrice": "BUY_NOW_PRICE"
  }

  const orderOptions: Record<string, string> = {
    asc: "+",
    desc: "-"
  }

  let url = "https://auctions.yahooapis.jp/app/list/v2/search/items?"
  let urlParams: string[] = []

  const addParam = (key: string, value: string | undefined | number | null | boolean, defaultValue?: string | number | boolean): void => {
    if (value !== undefined && value !== null) {
      urlParams.push(`${key}=${encodeURIComponent(String(value))}`)
    } else if (defaultValue !== undefined) {
      urlParams.push(`${key}=${encodeURIComponent(String(defaultValue))}`)
    }
  }

  const addArrayParam = (key: string, values: string[] | undefined): void => {
    if (values && values.length > 0) {
      values.forEach(val => {
        urlParams.push(`${key}=${encodeURIComponent(String(val))}`)
      })
    }
  }

  if (params.sort) {
    const order = params.order && orderOptions[params.order] ? orderOptions[params.order] : '-'
    const sortValue = sortOptions[params.sort] || 'RANKING'
    params.sort = `${order}${sortValue}`
  }

  addParam("offset", params.offset, 0)
  addParam("limit", params.limit, 102)
  addParam("query", params.query, '')
  
  // Price filters
  if (params.priceMin !== undefined && params.priceMin !== null) {
    addParam("minPrice", params.priceMin, undefined)
  }
  if (params.priceMax !== undefined && params.priceMax !== null) {
    addParam("maxPrice", params.priceMax, undefined)
  }
  if (params.buyNowPriceMin !== undefined && params.buyNowPriceMin !== null) {
    addParam("minBuyNowPrice", params.buyNowPriceMin, undefined)
  }
  if (params.buyNowPriceMax !== undefined && params.buyNowPriceMax !== null) {
    addParam("maxBuyNowPrice", params.buyNowPriceMax, undefined)
  }
  
  // Item condition filters
  addArrayParam("itemCondition", params.itemConditions)
  
  // Shipping filters
  if (params.isFreeShipping === true) {
    addParam("isFreeShipping", "true", undefined)
  }
  
  // Item attributes
  if (params.isNewArrival === true) {
    addParam("isNewArrival", "true", undefined)
  }
  if (params.isFeatured === true) {
    addParam("isFeatured", "true", undefined)
  } else if (params.isFeatured === false) {
    addParam("isFeatured", "false", undefined)
  } else {
    addParam("isFeatured", "false", "false")
  }
  if (params.hasImage === true) {
    addParam("hasImage", "true", undefined)
  }
  if (params.isFixedPrice === true) {
    addParam("isFixedPrice", "true", undefined)
  }
  if (params.hasBuyNowPrice === true) {
    addParam("hasBuyNowPrice", "true", undefined)
  }
  
  // Search target
  if (params.searchTarget) {
    addParam("searchTarget", params.searchTarget, undefined)
  }
  
  // Adult content
  addParam("isAdultOk", params.adultOk === true ? "true" : "false", "false")
  
  // Default required parameters
  addParam("status", "OPEN", "OPEN")
  addParam("sort", params.sort, "-RANKING")
  addParam("destinationPrefectureCode", "OSAKA", "OSAKA")
  addParam("rewriteQueryType", "KEYWORD", "KEYWORD")
  addParam("module", "category:hit,brand:hit,shp_spec:hit,initial_brand:hit", "category:hit,brand:hit,shp_spec:hit,initial_brand:hit")
  addParam("exceptSuspectedFake", "true", "true")
  addParam("appid", "dj00aiZpPXVkeDRaNE5IY1B1OCZzPWNvbnN1bWVyc2VjcmV0Jng9ZmM-", "dj00aiZpPXVkeDRaNE5IY1B1OCZzPWNvbnN1bWVyc2VjcmV0Jng9ZmM-")

  url += urlParams.join("&")

  console.log(url)

  const results = await $fetch<{
    items?: any[]
    totalResultsAvailable?: number
  }>(url, {
    headers: {
      "x-z-equipmentid": "210iqbd7hfk86",
      "x-z-os": "android",
      "x-z-app-version": "8.20.0",
      "x-z-os-version": "34",
      "user-agent": "Mozilla/5.0 (Linux; Android 14; Galaxy S10 Build/UP1A.231105.003.A1; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/113.0.5672.136 Mobile Safari/537.36 YJApp-ANDROID jp.co.yahoo.android.yauction/8.20.0",
      "x-z-bucket-name": "mfn_26834=ctrl_01&mfn_4928=sc_ctrl004_app&mfn_4932=popular&mfn_60638=sc_test001&mfn_60641=sc_ctrl001&mfn_64094=ctrl060&mfn_66602=ctrl040&mfn_67814=ctrl010&mfn_68009=c9&mfn_68066=test010&mfn_68069=c3&mfn_68777=test1&mfn_72705=test0&mfn_75033=c2&mfn_75039=c9",
      "accept-charset": "UTF-8"
    }
  })

  return {
    auctions: results.items,
    pagination: {
      currentPage: Math.floor((Number(params.offset) || 0) / (Number(params.limit) || 102)) + 1,
      totalPages: Math.ceil((results.totalResultsAvailable || 0) / (Number(params.limit) || 102)),
      hasNextPage: ((Number(params.offset) || 0) + (Number(params.limit) || 102)) < (results.totalResultsAvailable || 0),
      hasPreviousPage: (Number(params.offset) || 0) > 0,
      nextOffset: ((Number(params.offset) || 0) + (Number(params.limit) || 102)) < (results.totalResultsAvailable || 0) 
        ? (Number(params.offset) || 0) + (Number(params.limit) || 102) 
        : null,
      previousOffset: (Number(params.offset) || 0) > 0 
        ? Math.max(0, (Number(params.offset) || 0) - (Number(params.limit) || 102)) 
        : null,
      currentPageSize: results.items?.length || 0,
      totalResults: results.totalResultsAvailable || 0,
      numFound: results.totalResultsAvailable || 0,
    }
  }
}

export async function getYahooItem(itemId: string) {
  const appid = "dj00aiZpPXVkeDRaNE5IY1B1OCZzPWNvbnN1bWVyc2VjcmV0Jng9ZmM-"
  
  const data = await $fetch<{
    status?: string
    [key: string]: any
  }>(`https://auctions.yahooapis.jp/app/detail/v1/items/${itemId}?collectHistory=true&appid=${appid}`)

  if (!data) {
    throw new Error('Yahoo API returned no data')
  }

  // Normalize the status if it exists
  if (data.status) {
    data.status = normalizeStatus(data.status);
  }

  return data
}
