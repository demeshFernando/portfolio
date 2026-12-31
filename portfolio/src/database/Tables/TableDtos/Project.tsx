import { Table } from '../tableExporter';

const projectTable = new Table('Project', {
    ProjectID: {
        ColumnName: 'ProjectID',
        DataType: 'int',
        IsPrimaryKey: true,
        IsIdentityColumn: true
    },
    ProjectName: {
        ColumnName: 'ProjectName',
        DataType: 'string',
        IsRequired: true
    },
    Description: {
        ColumnName: 'Description',
        DataType: 'string'
    },
    ProjectTypeID: {
        ColumnName: 'ProjectTypeID',
        DataType: 'int',
        IsRequired: true,
        BindToTable: {
            TableName: 'utlProjectType',
            ColumnName: 'ProjectTypeID',
            DeleteOnCascade: true,
        },
    },
    GITLink: {
        ColumnName: 'GITLink',
        DataType: 'string'
    },
    ImgBlob: {
        ColumnName: 'ImgBlob',
        DataType: 'string'
    },
    OtherParas: {
        ColumnName: 'OtherParas',
        DataType: 'string'
    },
    StartDate: {
        ColumnName: 'StartDate',
        DataType: 'dateTime',
        IsRequired: true
    },
    EndDate: {
        ColumnName: 'EndDate',
        DataType: 'dateTime',
    },
    OrganizationID: {
        ColumnName: 'OrganizationID',
        DataType: 'int'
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
projectTable.addReferenceKeys([
    {
        ColumnName: 'OrganizationID',
        TableName: {
            'Organization': 'OrganizationID',
        },
        CascadeDelete: true,
    }
]);
projectTable.BulkAdd = [
    {
        ProjectID: 1,
        ProjectName: 'Portfolio',
        Description: 'This is the portfolio of me. The project you currently scrolling through to get the skills that the user has.',
        GITLink: 'https://github.com/demeshFernando/portfolio.git',
        ProjectTypeID: 1,
        StartDate: new Date('2026-01-01'),
        DateInserted: new Date('2026-12-29'),
        DateUpdated: new Date('2026-12-29')
    }
];

export const ProjectColumnNames = projectTable.ColumnNames;
export const Project = projectTable.Rows;