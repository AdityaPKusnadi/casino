/**
 * JSON File Database - Simple persistent storage
 * No native dependencies required
 */

const fs = require('fs');
const path = require('path');

class JsonDB {
  constructor(dbPath) {
    this.dbPath = dbPath;
    this.data = {};
    this.ensure();
  }

  ensure() {
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(this.dbPath)) {
      try {
        const raw = fs.readFileSync(this.dbPath, 'utf-8');
        this.data = JSON.parse(raw);
      } catch {
        this.data = {};
      }
    }
  }

  save() {
    fs.writeFileSync(this.dbPath, JSON.stringify(this.data, null, 2), 'utf-8');
  }

  collection(name) {
    if (!this.data[name]) {
      this.data[name] = [];
    }
    return new Collection(this, name);
  }
}

class Collection {
  constructor(db, name) {
    this.db = db;
    this.name = name;
  }

  get items() {
    return this.db.data[this.name];
  }

  insert(doc) {
    this.items.push(doc);
    this.db.save();
    return doc;
  }

  find(query = {}) {
    return this.items.filter(item => {
      for (const key of Object.keys(query)) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
  }

  findOne(query = {}) {
    return this.items.find(item => {
      for (const key of Object.keys(query)) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    }) || null;
  }

  update(query, updates) {
    let count = 0;
    for (const item of this.items) {
      let match = true;
      for (const key of Object.keys(query)) {
        if (item[key] !== query[key]) { match = false; break; }
      }
      if (match) {
        Object.assign(item, updates);
        count++;
      }
    }
    if (count > 0) this.db.save();
    return count;
  }

  delete(query) {
    const before = this.items.length;
    this.db.data[this.name] = this.items.filter(item => {
      for (const key of Object.keys(query)) {
        if (item[key] !== query[key]) return true;
      }
      return false;
    });
    this.db.save();
    return before - this.db.data[this.name].length;
  }

  count(query = {}) {
    return this.find(query).length;
  }

  /**
   * Get paginated results sorted by a field
   */
  paginate(query = {}, { page = 1, limit = 20, sortBy = null, sortDir = -1 } = {}) {
    let results = this.find(query);
    if (sortBy) {
      results.sort((a, b) => {
        if (a[sortBy] < b[sortBy]) return sortDir;
        if (a[sortBy] > b[sortBy]) return -sortDir;
        return 0;
      });
    }
    const total = results.length;
    const start = (page - 1) * limit;
    const items = results.slice(start, start + limit);
    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }
}

module.exports = JsonDB;
