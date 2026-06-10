/**
 * APIFeatures — chainable query builder for filtering, sorting, pagination
 * Usage: new APIFeatures(Model.find(), req.query).filter().sort().paginate()
 */
export class APIFeatures {
  constructor(query, queryString) {
    this.query       = query
    this.queryString = queryString
  }

  filter() {
    const exclude = ['page', 'limit', 'sort', 'fields', 'search']
    const qObj    = { ...this.queryString }
    exclude.forEach(k => delete qObj[k])

    // Support gte, gt, lte, lt operators: price[gte]=5 → { price: { $gte: 5 } }
    const qStr = JSON.stringify(qObj).replace(/\b(gte|gt|lte|lt)\b/g, m => `$${m}`)
    this.query = this.query.find(JSON.parse(qStr))
    return this
  }

  search(fields = ['name', 'description']) {
    if (this.queryString.search) {
      const regex = { $regex: this.queryString.search, $options: 'i' }
      this.query  = this.query.find({ $or: fields.map(f => ({ [f]: regex })) })
    }
    return this
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ')
      this.query   = this.query.sort(sortBy)
    } else {
      this.query = this.query.sort('-createdAt')
    }
    return this
  }

  paginate(defaultLimit = 12) {
    const page  = Math.max(1, parseInt(this.queryString.page)  || 1)
    const limit = Math.min(100, parseInt(this.queryString.limit) || defaultLimit)
    this.query  = this.query.skip((page - 1) * limit).limit(limit)
    this.page   = page
    this.limit  = limit
    return this
  }
}
