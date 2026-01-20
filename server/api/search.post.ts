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
      buyNowPriceMin,
      buyNowPriceMax,
      offset = 0, 
      limit = 50,
      page = 1,
      // Filters
      itemConditions,
      isFreeShipping,
      isNewArrival,
      isFeatured,
      hasImage,
      isFixedPrice,
      hasBuyNowPrice,
      searchTarget,
      adultOk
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
      buyNowPriceMin,
      buyNowPriceMax,
      offset: calculatedOffset,
      limit,
      itemConditions: Array.isArray(itemConditions) ? itemConditions : undefined,
      isFreeShipping: isFreeShipping === true || isFreeShipping === 'true',
      isNewArrival: isNewArrival === true || isNewArrival === 'true',
      isFeatured: isFeatured === true || isFeatured === 'true' ? true : isFeatured === false || isFeatured === 'false' ? false : undefined,
      hasImage: hasImage === true || hasImage === 'true',
      isFixedPrice: isFixedPrice === true || isFixedPrice === 'true',
      hasBuyNowPrice: hasBuyNowPrice === true || hasBuyNowPrice === 'true',
      searchTarget,
      adultOk: adultOk === true || adultOk === 'true'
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

