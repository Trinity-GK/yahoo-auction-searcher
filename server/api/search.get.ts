import { searchYahooAuction } from '../utils/shop-apis'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const { 
      q: queryParam, 
      sort = 'recommended', 
      order = 'desc', 
      priceMax, 
      priceMin, 
      page = 1,
      limit = 50
    } = query

    if (!queryParam || typeof queryParam !== 'string') {
      throw createError({
        statusCode: 400,
        statusMessage: 'Search query is required'
      })
    }

    // Calculate offset from page
    const offset = (Number(page) - 1) * Number(limit)

    // Call Yahoo Auction API
    const results = await searchYahooAuction({
      query: queryParam,
      sort: sort as string,
      order: order as string,
      priceMax: priceMax ? Number(priceMax) : undefined,
      priceMin: priceMin ? Number(priceMin) : undefined,
      offset,
      limit: Number(limit)
    })

    return {
      success: true,
      data: results
    }
  } catch (error: any) {
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.message || 'An error occurred while searching'
    })
  }
})

