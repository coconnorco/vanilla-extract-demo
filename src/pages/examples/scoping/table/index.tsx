import React from 'react';
import * as styles from './index.css';
import clsx from 'clsx';

interface TableData {
  [key: string]: string | number;
}

interface TableProps {
  data: TableData[];
  className?: string;
}

export const Table: React.FC<TableProps> = ({ data, className }) => {
  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }

  // Extract column headers from the first data object
  const headers = Object.keys(data[0]);

  return (
    <table className={clsx(styles.table, className)}>
      <thead className={styles.tableHeader}>
        <tr>
          {headers.map(header => (
            <th key={header} className={styles.tableHeaderCell}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className={styles.tableRow}>
            {headers.map(header => (
              <td key={header} className={styles.tableCell}>
                {row[header]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
