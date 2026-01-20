import { searchYahooAuction } from '../utils/shop-apis'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { 
      query, 
      sort = 'recommended', 
      order = 'desc', 
      priceMax, 
      priceMin, 
      offset = 0, 
      limit = 50,
      page = 1
    } = body

    if (!query || typeof query !== 'string') {
      throw createError({
        statusCode: 400,
        statusMessage: 'Search query is required'
      })
    }

    // Calculate offset from page if provided
    const calculatedOffset = page > 1 ? (page - 1) * limit : offset

    // Call Yahoo Auction API
    const results = await searchYahooAuction({
      query,
      sort,
      order,
      priceMax,
      priceMin,
      offset: calculatedOffset,
      limit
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