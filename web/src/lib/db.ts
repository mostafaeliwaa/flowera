import { Pool, QueryResult, QueryResultRow } from 'pg';

const marketingPool = new Pool({
  connectionString: process.env.MARKETING_DATABASE_URL || process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

const salesPool = new Pool({
  connectionString: process.env.SALES_DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

const runQuery = (pool: Pool) => async <T extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> => {
  const start = Date.now();
  try {
    const res = await pool.query<T>(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV === 'development') {
      console.log('Executed query', { text, duration, rows: res.rowCount });
    }
    return res;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

export const query = runQuery(marketingPool);
export const marketingQuery = runQuery(marketingPool);
export const salesQuery = runQuery(salesPool);

export { marketingPool, salesPool };
export default marketingPool;
