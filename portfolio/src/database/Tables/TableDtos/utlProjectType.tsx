import { Table } from '../tableExporter';

const utlProjectTypeTable = new Table('utlProjectType', {
    ProjectTypeID: {
        ColumnName: 'ProjectTypeID',
        DataType: 'int',
        IsPrimaryKey: true,
        IsIdentityColumn: true
    },
    ProjectTypeName: {
        ColumnName: 'ProjectTypeName',
        DataType: 'string',
        IsRequired: true
    },
    Description: {
        ColumnName: 'Description',
        DataType: 'string'
    },
    IsActive: {
        ColumnName: 'IsActive',
        DataType: 'bool',
        IsRequired: true
    },
    EndDate: {
        ColumnName: 'EndDate',
        DataType: 'dateTime',
    },
    DateInserted: {
        ColumnName: 'DateInserted',
        DataType: 'dateTime',
        IsRequired: true
    },
    DateUpdated: {
        ColumnName: 'DateUpdated',
        DataType: 'dateTime',
        IsRequired: true
    },
});
utlProjectTypeTable.BulkAdd = [
    {
        ProjectTypeID: 1,
        ProjectTypeName: 'Software Development',
        Description: 'This category holds data related with software development projects.',
        IsActive: true,
        DateInserted: new Date('2026-12-29'),
        DateUpdated: new Date('2026-12-29')
    }
];

export const utlProjectTypeColumnNames = utlProjectTypeTable.ColumnNames;
export const utlProjectType = utlProjectTypeTable.Rows;