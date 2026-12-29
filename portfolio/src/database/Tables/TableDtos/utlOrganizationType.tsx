import { Table } from '../tableExporter';

const utlOrganizationType = new Table('utlOrganizationType', {
    OrganizationTypeID: {
        ColumnName: 'OrganizationTypeID',
        DataType: 'int',
        IsPrimaryKey: true,
        IsIdentityColumn: true
    },
    Name: {
        ColumnName: 'Name',
        DataType: 'string',
        IsRequired: true
    },
    Description: {
        ColumnName: 'Description',
        DataType: 'string',
        IsRequired: true
    },
    IsActive: {
        ColumnName: 'IsActive',
        DataType: 'bool',
        IsRequired: true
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
utlOrganizationType.BulkAdd = [
    {
        OrganizationTypeID: 1,
        Name: 'Academic',
        IsActive: true,
        Description: 'This view will hold specifies to make the view suitable for the front end',
        DateInserted: new Date('2026-01-04'),
        DateUpdated: new Date('2026-01-04')
    },
    {
        OrganizationTypeID: 2,
        Name: 'Work',
        IsActive: true,
        Description: 'This view spcifies to make the view suitable for the undergraduate',
        DateInserted: new Date('2026-01-04'),
        DateUpdated: new Date('2026-01-04')
    }
];

export const utlOrganizationTypeColumns = utlOrganizationType.ColumnNames;
export const utlOrganizationTypeRows = utlOrganizationType.Rows;