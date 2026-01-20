<template>
  <UApp>
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div class="w-full px-4 py-8">
        <!-- Header with Language Switcher -->
        <div class="flex justify-between items-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            {{ $t('search.title') }}
          </h1>
          <div class="flex items-center gap-2">
            <Icon name="i-heroicons-language" class="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <USelect
              v-model="currentLocale"
              :items="localeOptions"
              class="w-32"
              @update:model-value="changeLocale"
            />
          </div>
        </div>
        
        <!-- Search Form -->
        <UCard class="mb-6">
          <form @submit.prevent="performSearch" class="space-y-4">
            <div class="flex gap-4">
              <UInput
                v-model="searchQuery"
                :placeholder="$t('search.placeholder')"
                size="lg"
                class="flex-1"
                required
              />
              <UButton
                type="submit"
                :loading="loading"
                size="lg"
                color="primary"
              >
                {{ loading ? $t('search.loading') : $t('search.button') }}
              </UButton>
            </div>
            
            <!-- Basic Filters -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {{ $t('search.sortBy') }}
                </label>
                <USelect
                  v-model="sortBy"
                  :items="sortOptions"
                  :placeholder="$t('search.sortBy')"
                  class="w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {{ $t('search.minPrice') }}
                </label>
                <UInput
                  v-model.number="minPrice"
                  type="number"
                  min="0"
                  placeholder="0"
                  class="w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {{ $t('search.maxPrice') }}
                </label>
                <UInput
                  v-model.number="maxPrice"
                  type="number"
                  min="0"
                  placeholder="0"
                  class="w-full"
                />
              </div>
              <div class="flex items-end gap-2">
                <UButton
                  type="button"
                  @click="toggleFilters"
                  color="gray"
                  variant="outline"
                  class="flex-1"
                >
                  <Icon :name="showFilters ? 'i-heroicons-chevron-up' : 'i-heroicons-chevron-down'" class="w-4 h-4 mr-1" />
                  <span>{{ showFilters ? $t('search.hideFilters') : $t('search.showFilters') }}</span>
                </UButton>
                <UButton
                  type="button"
                  @click="resetFilters"
                  color="gray"
                  variant="outline"
                  class="flex-1"
                >
                  {{ $t('search.reset') }}
                </UButton>
              </div>
            </div>
            
            <!-- Advanced Filters (Collapsible) -->
            <div v-if="showFilters" class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <!-- Buy Now Price -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {{ $t('search.buyNowPriceMin') }}
                  </label>
                  <UInput
                    v-model.number="buyNowPriceMin"
                    type="number"
                    min="0"
                    placeholder="0"
                    class="w-full"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {{ $t('search.buyNowPriceMax') }}
                  </label>
                  <UInput
                    v-model.number="buyNowPriceMax"
                    type="number"
                    min="0"
                    placeholder="0"
                    class="w-full"
                  />
                </div>
                
                <!-- Item Condition -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {{ $t('search.itemCondition') }}
                  </label>
                  <USelect
                    v-model="itemCondition"
                    :items="itemConditionOptions"
                    class="w-full"
                    :placeholder="$t('search.itemCondition')"
                  />
                </div>
                
                <!-- Search Target -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {{ $t('search.searchTarget') }}
                  </label>
                  <USelect
                    v-model="searchTarget"
                    :items="searchTargetOptions"
                    class="w-full"
                  />
                </div>
              </div>
              
              <!-- Checkboxes -->
              <div class="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                <UCheckbox
                  v-model="isFreeShipping"
                  :label="$t('search.freeShipping')"
                />
                <UCheckbox
                  v-model="isNewArrival"
                  :label="$t('search.newArrival')"
                />
                <UCheckbox
                  v-model="isFeatured"
                  :label="$t('search.featured')"
                />
                <UCheckbox
                  v-model="hasImage"
                  :label="$t('search.hasImage')"
                />
                <UCheckbox
                  v-model="isFixedPrice"
                  :label="$t('search.fixedPrice')"
                />
                <UCheckbox
                  v-model="hasBuyNowPrice"
                  :label="$t('search.hasBuyNow')"
                />
                <UCheckbox
                  v-model="adultOk"
                  :label="$t('search.adultOk')"
                />
              </div>
            </div>
          </form>
        </UCard>

        <!-- Error Message -->
        <UAlert
          v-if="error"
          color="red"
          variant="soft"
          :title="error"
          class="mb-6"
        />

        <!-- Results -->
        <div v-if="results">
          <div class="mb-4 flex justify-between items-center flex-wrap gap-4">
            <div class="text-gray-700 dark:text-gray-300">
              {{ $t('search.results') }}: <strong class="text-gray-900 dark:text-white">{{ results.totalResults }}</strong> | 
              {{ $t('search.page') }}: <strong class="text-gray-900 dark:text-white">{{ currentPage }}</strong>
            </div>
            <div class="flex items-center gap-2">
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                {{ $t('search.layout') }}:
              </label>
              <USelect
                v-model="layout"
                :items="layoutOptions"
                class="w-40"
              />
            </div>
          </div>
          
          <UCard v-if="results.items.length === 0" class="p-8 text-center">
            <p class="text-gray-500 dark:text-gray-400">{{ $t('search.noResults') }}</p>
          </UCard>
          
          <!-- Grid Layout -->
          <div v-else-if="layout !== 'list'" :class="[gridClass, 'gap-6 mb-6']">
            <UCard
              v-for="item in results.items"
              :key="item.id"
              class="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div class="aspect-square bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <img
                  v-if="item.imageUrl"
                  :src="item.imageUrl"
                  :alt="item.title"
                  class="w-full h-full object-cover"
                  @error="handleImageError"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
                  No Image
                </div>
              </div>
              <div class="p-4">
                <h3 class="font-semibold text-lg mb-2 line-clamp-2 text-gray-900 dark:text-white">
                  {{ item.title }}
                </h3>
                <div class="space-y-1 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div>
                    <strong class="text-gray-900 dark:text-white">{{ $t('search.price') }}:</strong> 
                    <span class="text-primary-600 dark:text-primary-400 font-semibold">¥{{ item.price.toLocaleString() }}</span>
                  </div>
                  <div v-if="item.buyNowPrice">
                    <strong class="text-gray-900 dark:text-white">{{ $t('search.buyNowPrice') }}:</strong> 
                    <span class="text-green-600 dark:text-green-400 font-semibold">¥{{ item.buyNowPrice.toLocaleString() }}</span>
                  </div>
                  <div v-if="item.bidCount > 0">
                    <strong class="text-gray-900 dark:text-white">{{ $t('search.bids') }}:</strong> {{ item.bidCount }}
                  </div>
                  <div v-if="item.timeRemaining">
                    <strong class="text-gray-900 dark:text-white">{{ $t('search.timeRemaining') }}:</strong> {{ item.timeRemaining }}
                  </div>
                  <!-- Seller info not available in search results (only ID is provided) -->
                </div>
                <UButton
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  color="primary"
                  block
                  variant="solid"
                  tag="a"
                >
                  {{ $t('search.viewAuction') }}
                </UButton>
              </div>
            </UCard>
          </div>
          
          <!-- List Layout -->
          <div v-else class="space-y-4 mb-6">
            <UCard
              v-for="item in results.items"
              :key="item.id"
              class="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div class="flex gap-4">
                <div class="w-32 h-32 flex-shrink-0 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <img
                    v-if="item.imageUrl"
                    :src="item.imageUrl"
                    :alt="item.title"
                    class="w-full h-full object-cover"
                    @error="handleImageError"
                  />
                  <div v-else class="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs">
                    No Image
                  </div>
                </div>
                <div class="flex-1 p-4">
                  <h3 class="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
                    {{ item.title }}
                  </h3>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <div>
                      <strong class="text-gray-900 dark:text-white">{{ $t('search.price') }}:</strong> 
                      <span class="text-primary-600 dark:text-primary-400 font-semibold">¥{{ item.price.toLocaleString() }}</span>
                    </div>
                    <div v-if="item.buyNowPrice">
                      <strong class="text-gray-900 dark:text-white">{{ $t('search.buyNowPrice') }}:</strong> 
                      <span class="text-green-600 dark:text-green-400 font-semibold">¥{{ item.buyNowPrice.toLocaleString() }}</span>
                    </div>
                    <div v-if="item.bidCount > 0">
                      <strong class="text-gray-900 dark:text-white">{{ $t('search.bids') }}:</strong> {{ item.bidCount }}
                    </div>
                    <div v-if="item.timeRemaining">
                      <strong class="text-gray-900 dark:text-white">{{ $t('search.timeRemaining') }}:</strong> {{ item.timeRemaining }}
                    </div>
                  </div>
                  <UButton
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    color="primary"
                    variant="solid"
                    tag="a"
                    class="inline-block"
                  >
                    {{ $t('search.viewAuction') }}
                  </UButton>
                </div>
              </div>
            </UCard>
          </div>

          <!-- Pagination -->
          <div v-if="results.hasMore || currentPage > 1" class="flex justify-center gap-4">
            <UButton
              v-if="currentPage > 1"
              @click="goToPage(currentPage - 1)"
              :disabled="loading"
              color="gray"
              variant="outline"
            >
              {{ $t('search.previous') }}
            </UButton>
            <UButton
              v-if="results.hasMore"
              @click="goToPage(currentPage + 1)"
              :disabled="loading"
              color="gray"
              variant="outline"
            >
              {{ $t('search.next') }}
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </UApp>
</template>

<script setup>
const { t, locale, setLocale } = useI18n()
const route = useRoute()
const router = useRouter()

// Language switcher
const currentLocale = ref(locale.value)
const localeOptions = [
  { label: 'English', value: 'en' },
  { label: '日本語', value: 'ja' }
]

const changeLocale = async (newLocale) => {
  await setLocale(newLocale)
  currentLocale.value = newLocale
}

// Watch for locale changes from outside
watch(locale, (newLocale) => {
  currentLocale.value = newLocale
})

const searchQuery = ref('')
const sortBy = ref('score2')
const minPrice = ref('')
const maxPrice = ref('')
const buyNowPriceMin = ref('')
const buyNowPriceMax = ref('')
const showFilters = ref(false)
const itemCondition = ref('')
const searchTarget = ref('')
const isFreeShipping = ref(false)
const isNewArrival = ref(false)
const isFeatured = ref(false)
const hasImage = ref(false)
const isFixedPrice = ref(false)
const hasBuyNowPrice = ref(false)
const adultOk = ref(false)
const loading = ref(false)
const error = ref(null)
const results = ref(null)
const currentPage = ref(1)
const layout = ref('grid5') // Default to 5 column grid

// Flag to prevent infinite loops when syncing with URL
const isUpdatingFromURL = ref(false)
const isUpdatingToURL = ref(false) // Flag to prevent route watcher when we update URL

// Define sort options - using computed to make them reactive to language changes
const sortOptions = computed(() => [
  { label: t('search.sortRelevance'), value: 'score2' },
  { label: t('search.sortPriceLow'), value: 'cid' },
  { label: t('search.sortPriceHigh'), value: 'cid_desc' },
  { label: t('search.sortEndingSoon'), value: 'end' },
  { label: t('search.sortNewest'), value: 'new' },
  { label: t('search.sortBidsHigh'), value: 'bids' },
  { label: t('search.sortBidsLow'), value: 'lowestBids' }
])

const itemConditionOptions = computed(() => [
  { label: t('search.conditionNew'), value: 'NEW' },
  { label: t('search.conditionUsed10'), value: 'USED10' },
  { label: t('search.conditionUsed20'), value: 'USED20' },
  { label: t('search.conditionUsed40'), value: 'USED40' },
  { label: t('search.conditionUsed60'), value: 'USED60' },
  { label: t('search.conditionUsed80'), value: 'USED80' }
])

const searchTargetOptions = computed(() => [
  { label: t('search.searchTitleOnly'), value: 'TITLE_ONLY' },
  { label: t('search.searchTitleAndDesc'), value: 'TITLE_AND_DESCRIPTION' }
])

const layoutOptions = computed(() => [
  { label: t('search.layoutList'), value: 'list' },
  { label: t('search.layoutGrid3'), value: 'grid3' },
  { label: t('search.layoutGrid4'), value: 'grid4' },
  { label: t('search.layoutGrid5'), value: 'grid5' },
  { label: t('search.layoutGrid6'), value: 'grid6' },
  { label: t('search.layoutGrid7'), value: 'grid7' },
  { label: t('search.layoutGrid8'), value: 'grid8' },
  { label: t('search.layoutGrid9'), value: 'grid9' },
  { label: t('search.layoutGrid10'), value: 'grid10' }
])

const gridClass = computed(() => {
  if (layout.value === 'list') return ''
  const cols = layout.value.replace('grid', '')
  const gridMap = {
    'grid3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    'grid4': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    'grid5': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5',
    'grid6': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6',
    'grid7': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7',
    'grid8': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8',
    'grid9': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9',
    'grid10': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10'
  }
  return gridMap[layout.value] || 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
})


const toggleFilters = () => {
  showFilters.value = !showFilters.value
}

// Map sort values from UI to API format
const mapSortToAPI = (sort) => {
  const sortMap = {
    'score2': 'recommended',
    'cid': 'price',
    'cid_desc': 'highestPrice',
    'end': 'time',
    'new': 'new',
    'bids': 'bids',
    'lowestBids': 'lowestBids'
  }
  return sortMap[sort] || 'recommended'
}

// Map auction item to display format
const mapAuctionItem = (auction) => {
  // Map from actual Yahoo Auction API response structure
  const itemId = auction.auctionId || ''
  const title = auction.title || ''
  const price = auction.price || 0
  const buyNowPrice = auction.buyNowPrice || null
  const bidCount = auction.bidCount || 0
  const imageUrl = auction.imageUrl || ''
  // Note: Search API only provides seller ID (aucUserId), not display name
  // Seller name is not available in search results, so we don't include it
  const endTime = auction.endTime || ''
  
  // Calculate time remaining from endTime
  let timeRemaining = ''
  if (endTime) {
    try {
      const end = new Date(endTime)
      const now = new Date()
      const diff = end - now
      
      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        
        if (days > 0) {
          timeRemaining = `${days}日${hours}時間`
        } else if (hours > 0) {
          timeRemaining = `${hours}時間${minutes}分`
        } else {
          timeRemaining = `${minutes}分`
        }
      } else {
        timeRemaining = '終了'
      }
    } catch (e) {
      timeRemaining = endTime
    }
  }
  
  const url = itemId ? `https://page.auctions.yahoo.co.jp/jp/auction/${itemId}` : ''
  
  return {
    id: itemId,
    title,
    price: typeof price === 'string' ? parseInt(price.replace(/[^\d]/g, '')) || 0 : price,
    buyNowPrice: buyNowPrice ? (typeof buyNowPrice === 'string' ? parseInt(buyNowPrice.replace(/[^\d]/g, '')) || 0 : buyNowPrice) : null,
    bidCount: typeof bidCount === 'string' ? parseInt(bidCount) || 0 : bidCount,
    timeRemaining,
    imageUrl,
    url
    // Seller name not included - search API only provides ID, not display name
  }
}

// Track if we've performed an initial search
const hasSearched = ref(false)

// Function to update URL with current search state
const updateURL = () => {
  if (isUpdatingFromURL.value) return
  
  // Set flag to prevent route watcher from triggering
  isUpdatingToURL.value = true
  
  const query = {
    q: searchQuery.value || undefined,
    sort: sortBy.value !== 'score2' ? sortBy.value : undefined,
    minPrice: minPrice.value || undefined,
    maxPrice: maxPrice.value || undefined,
    buyNowMin: buyNowPriceMin.value || undefined,
    buyNowMax: buyNowPriceMax.value || undefined,
    condition: itemCondition.value || undefined,
    target: searchTarget.value || undefined,
    freeShipping: isFreeShipping.value || undefined,
    newArrival: isNewArrival.value || undefined,
    featured: isFeatured.value || undefined,
    hasImage: hasImage.value || undefined,
    fixedPrice: isFixedPrice.value || undefined,
    hasBuyNow: hasBuyNowPrice.value || undefined,
    adultOk: adultOk.value || undefined,
    layout: layout.value !== 'grid5' ? layout.value : undefined,
    page: currentPage.value > 1 ? currentPage.value : undefined
  }
  
  // Remove undefined values
  Object.keys(query).forEach(key => {
    if (query[key] === undefined || query[key] === '') {
      delete query[key]
    }
  })
  
  router.replace({ query }).finally(() => {
    // Reset flag after URL update completes
    setTimeout(() => {
      isUpdatingToURL.value = false
    }, 100)
  })
}

// Function to load state from URL
const loadFromURL = () => {
  isUpdatingFromURL.value = true
  
  const query = route.query
  
  if (query.q) searchQuery.value = String(query.q)
  if (query.sort) sortBy.value = String(query.sort)
  if (query.minPrice) minPrice.value = String(query.minPrice)
  if (query.maxPrice) maxPrice.value = String(query.maxPrice)
  if (query.buyNowMin) buyNowPriceMin.value = String(query.buyNowMin)
  if (query.buyNowMax) buyNowPriceMax.value = String(query.buyNowMax)
  if (query.condition) itemCondition.value = String(query.condition)
  if (query.target) searchTarget.value = String(query.target)
  if (query.freeShipping) isFreeShipping.value = query.freeShipping === 'true' || query.freeShipping === '1'
  if (query.newArrival) isNewArrival.value = query.newArrival === 'true' || query.newArrival === '1'
  if (query.featured) isFeatured.value = query.featured === 'true' || query.featured === '1'
  if (query.hasImage) hasImage.value = query.hasImage === 'true' || query.hasImage === '1'
  if (query.fixedPrice) isFixedPrice.value = query.fixedPrice === 'true' || query.fixedPrice === '1'
  if (query.hasBuyNow) hasBuyNowPrice.value = query.hasBuyNow === 'true' || query.hasBuyNow === '1'
  if (query.adultOk) adultOk.value = query.adultOk === 'true' || query.adultOk === '1'
  if (query.layout) layout.value = String(query.layout)
  if (query.page) currentPage.value = parseInt(String(query.page)) || 1
  
  // If there's a search query in URL, perform the search
  if (query.q && String(query.q).trim()) {
    hasSearched.value = true
    // Temporarily set flag to prevent URL update during load
    isUpdatingFromURL.value = true
    performSearch().finally(() => {
      isUpdatingFromURL.value = false
    })
  } else {
    isUpdatingFromURL.value = false
  }
}

// Load from URL on mount
onMounted(() => {
  loadFromURL()
})

// Watch route changes (for browser back/forward)
watch(() => route.query, () => {
  if (!isUpdatingFromURL.value && !isUpdatingToURL.value) {
    loadFromURL()
  }
}, { deep: true })

const performSearch = async () => {
  if (!searchQuery.value.trim()) {
    hasSearched.value = false
    return
  }
  
  hasSearched.value = true
  loading.value = true
  error.value = null
  currentPage.value = 1
  
  try {
    const body = {
      query: searchQuery.value,
      sort: mapSortToAPI(sortBy.value),
      order: sortBy.value === 'cid' || sortBy.value === 'lowestBids' ? 'asc' : 'desc',
      priceMin: minPrice.value || undefined,
      priceMax: maxPrice.value || undefined,
      page: 1,
      limit: 50
    }
    
    // Add optional filters
    if (buyNowPriceMin.value) body.buyNowPriceMin = buyNowPriceMin.value
    if (buyNowPriceMax.value) body.buyNowPriceMax = buyNowPriceMax.value
    if (itemCondition.value) body.itemConditions = [itemCondition.value]
    if (searchTarget.value) body.searchTarget = searchTarget.value
    if (isFreeShipping.value) body.isFreeShipping = true
    if (isNewArrival.value) body.isNewArrival = true
    if (isFeatured.value) body.isFeatured = true
    if (hasImage.value) body.hasImage = true
    if (isFixedPrice.value) body.isFixedPrice = true
    if (hasBuyNowPrice.value) body.hasBuyNowPrice = true
    if (adultOk.value) body.adultOk = true
    
    const response = await $fetch('/api/search', {
      method: 'POST',
      body
    })
    
    // Map response to expected format
    if (response.success && response.data) {
      const apiData = response.data
      results.value = {
        items: (apiData.auctions || []).map(mapAuctionItem),
        totalResults: apiData.pagination?.totalResults || apiData.pagination?.numFound || 0,
        page: apiData.pagination?.currentPage || 1,
        hasMore: apiData.pagination?.hasNextPage || false
      }
    } else {
      throw new Error('Invalid response format')
    }
  } catch (err) {
    error.value = err.data?.message || err.message || t('search.error')
    results.value = null
  } finally {
    loading.value = false
    // URL is updated by watchers, don't update here to avoid double updates
  }
}

const goToPage = async (page) => {
  if (!searchQuery.value.trim()) return
  
  loading.value = true
  error.value = null
  currentPage.value = page
  
  try {
    const body = {
      query: searchQuery.value,
      sort: mapSortToAPI(sortBy.value),
      order: sortBy.value === 'cid' || sortBy.value === 'lowestBids' ? 'asc' : 'desc',
      priceMin: minPrice.value || undefined,
      priceMax: maxPrice.value || undefined,
      page: page,
      limit: 50
    }
    
    // Add optional filters
    if (buyNowPriceMin.value) body.buyNowPriceMin = buyNowPriceMin.value
    if (buyNowPriceMax.value) body.buyNowPriceMax = buyNowPriceMax.value
    if (itemCondition.value) body.itemConditions = [itemCondition.value]
    if (searchTarget.value) body.searchTarget = searchTarget.value
    if (isFreeShipping.value) body.isFreeShipping = true
    if (isNewArrival.value) body.isNewArrival = true
    if (isFeatured.value) body.isFeatured = true
    if (hasImage.value) body.hasImage = true
    if (isFixedPrice.value) body.isFixedPrice = true
    if (hasBuyNowPrice.value) body.hasBuyNowPrice = true
    if (adultOk.value) body.adultOk = true
    
    const response = await $fetch('/api/search', {
      method: 'POST',
      body
    })
    
    // Map response to expected format
    if (response.success && response.data) {
      const apiData = response.data
      results.value = {
        items: (apiData.auctions || []).map(mapAuctionItem),
        totalResults: apiData.pagination?.totalResults || apiData.pagination?.numFound || 0,
        page: apiData.pagination?.currentPage || page,
        hasMore: apiData.pagination?.hasNextPage || false
      }
    } else {
      throw new Error('Invalid response format')
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
    updateURL() // Update URL after page change
  } catch (err) {
    error.value = err.data?.message || err.message || t('search.error')
  } finally {
    loading.value = false
  }
}

const resetFilters = () => {
  sortBy.value = 'score2'
  minPrice.value = ''
  maxPrice.value = ''
  buyNowPriceMin.value = ''
  buyNowPriceMax.value = ''
  itemCondition.value = ''
  searchTarget.value = ''
  isFreeShipping.value = false
  isNewArrival.value = false
  isFeatured.value = false
  hasImage.value = false
  isFixedPrice.value = false
  hasBuyNowPrice.value = false
  adultOk.value = false
}

// Watch for filter changes and automatically search
// Only search if we've already performed an initial search
let filterDebounceTimer = null
watch([sortBy, itemCondition, searchTarget, 
       isFreeShipping, isNewArrival, isFeatured, hasImage, isFixedPrice, hasBuyNowPrice, adultOk], 
  () => {
    if (!isUpdatingFromURL.value && hasSearched.value && searchQuery.value.trim()) {
      clearTimeout(filterDebounceTimer)
      filterDebounceTimer = setTimeout(() => {
        updateURL()
        performSearch()
      }, 100) // Small debounce to batch rapid filter changes
    }
  }
)

// Debounce price inputs to avoid too many API calls while typing
let priceDebounceTimer = null
watch([minPrice, maxPrice, buyNowPriceMin, buyNowPriceMax], () => {
  if (!isUpdatingFromURL.value && hasSearched.value && searchQuery.value.trim()) {
    clearTimeout(priceDebounceTimer)
    priceDebounceTimer = setTimeout(() => {
      updateURL()
      performSearch()
    }, 500) // Wait 500ms after user stops typing
  }
})

const handleImageError = (event) => {
  event.target.style.display = 'none'
}
</script>

<style>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Grid layout classes for dynamic columns */
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
.grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
.grid-cols-7 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
.grid-cols-8 { grid-template-columns: repeat(8, minmax(0, 1fr)); }
.grid-cols-9 { grid-template-columns: repeat(9, minmax(0, 1fr)); }
.grid-cols-10 { grid-template-columns: repeat(10, minmax(0, 1fr)); }

@media (min-width: 1024px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lg\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .lg\:grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .lg\:grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .lg\:grid-cols-7 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .lg\:grid-cols-8 { grid-template-columns: repeat(8, minmax(0, 1fr)); }
  .lg\:grid-cols-9 { grid-template-columns: repeat(9, minmax(0, 1fr)); }
  .lg\:grid-cols-10 { grid-template-columns: repeat(10, minmax(0, 1fr)); }
}
</style>
