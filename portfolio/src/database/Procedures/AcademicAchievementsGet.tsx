/*
This function is used to fetch the academic details
Created Date: 2026-01-20
*/

import { sort } from '../Functions/sort';
import { Tables } from '../Tables/tableExporter';

type ExperiencePositionsProps = {
    maxRows?: number;
};

type AcademicsFetchType = {
    ID: number;
    Name: string;
    StartDate: Date;
    EndDate?: Date;
};

type AcademicFetchType = {
    ID: number;
    Header: string;
    SubHeaderID?: number;
    SubHeader?: string;
    Img?: string;
    StartDate?: Date;
    EndDate?: Date;
    SubOptions?: {
        ID: number;
        Name: string;
        Options: {
            ID: number;
            OptionHeader: string;
            StartDate?: Date;
            EndDate?: Date;
        }[];
    }[];
    ExternalLinks?: {
        Url: string;
        Icon?: string;
    };
};

async function AcademicsGet(props: ExperiencePositionsProps = { maxRows: 3 }): Promise<AcademicsFetchType[]> {
    const returnResult: AcademicsFetchType[] = [];
    const organizationTypes = (await Tables.utlOrganizationType()).Pointer.filter(orgType => orgType.OrganizationTypeID === 1 && orgType.IsActive); // 1 = academic
    const organizations = (await Tables.Organization()).Pointer.filter(org => organizationTypes.length === 1 && org.OrganizationTypeID === organizationTypes[0].OrganizationTypeID);
    const sortedOrganizations = sort(organizations, 'DateJoined', 'desc');
    for (const organization of sortedOrganizations.slice(0, props.maxRows)) {
        const positions = (await Tables.OrganizationPosition()).Pointer.filter(pos => pos.OrganizationID === organization.OrganizationID);
        if (positions.length === 0) continue;

        returnResult.push({
            ID: organization.OrganizationID,
            Name: organization.OrganizationName,
            StartDate: organization.DateJoined,
            EndDate: organization.DateResigned
        });
    }

    return returnResult;
}

async function AcademicGet(AcademicID: number): Promise<AcademicFetchType> {
    const returnResult: AcademicFetchType = {
        ID: AcademicID,
        Header: '',
        SubHeaderID: undefined,
        SubHeader: '',
        Img: '',
        StartDate: undefined,
        EndDate: undefined,
        SubOptions: [],
        ExternalLinks: {
            Url: '',
            Icon: ''
        }
    };

    // loading tables
    const academic = (await Tables.Organization()).Pointer.find(org => org.OrganizationID === AcademicID);
    // if we do have an organization then we can move forward
    if (academic) {
        returnResult.ID = academic.OrganizationID;
        returnResult.Header = academic.OrganizationName;
        if(academic.Img) returnResult.Img = academic.Img;

        const positionsOrg = (await Tables.OrganizationPosition()).Pointer.filter(pos => pos.OrganizationID === AcademicID);
        const technologiesOrg = (await Tables.TechnologyOrganization()).Pointer.filter(techOrg => techOrg.OrganizationID === AcademicID);
        const subOptions: {
            ID: number;
            Name: string;
            Options: {
                ID: number;
                OptionHeader: string;
                StartDate?: Date;
                EndDate?: Date;
            }[];
        }[] = [];

        if (positionsOrg.length > 0) {

            // let's find out the users current position
            const positions = (await Tables.utlJobPosition()).Pointer;

            // since we are filtering the positions based on the organization,
            // let's filter them out based on the organizationID
            const filteredPositions = positions.filter(pos => positionsOrg.some(orgPos => orgPos.PositionID === pos.PositionID));

            // setting up the sub headers to the return result
            const lastActivePositionOrg = sort(positionsOrg, 'StartedDate', 'desc');
            const lastActivePosition = filteredPositions.find(pos => pos.PositionID === lastActivePositionOrg[0].PositionID);
            returnResult.SubHeaderID = lastActivePosition?.PositionID;
            returnResult.SubHeader = lastActivePosition?.Position || '';

            // we do not need to use the last active position in the sub options
            // so, let's remove them
            const removedFilteredPositions = filteredPositions.filter(pos => pos.PositionID !== lastActivePositionOrg[0].PositionID);
            const removedPositionsOrg = positionsOrg.filter(orgPos => orgPos.PositionID !== lastActivePositionOrg[0].PositionID);
            const sortedRemovedFilteredPositionOrg = sort(removedPositionsOrg, 'StartedDate', 'desc');
            const pastPosition: {
                ID: number;
                Name: string;
                Options: {
                    ID: number;
                    OptionHeader: string;
                    StartDate?: Date;
                    EndDate?: Date;
                }[];
            } = {
                ID: -1,
                Name: 'Past Positions',
                Options: []
            };

            sortedRemovedFilteredPositionOrg.forEach(orgPos => {
                const position = removedFilteredPositions.find(pos => pos.PositionID === orgPos.PositionID);
                if (position) {
                    pastPosition.Options.push({
                        ID: position.PositionID,
                        OptionHeader: position.Position,
                        StartDate: orgPos.StartedDate,
                        EndDate: orgPos.EndedDate
                    });
                }
            });

            if(sortedRemovedFilteredPositionOrg.length > 0)
                subOptions.push(pastPosition);
        }

        // let's look for technologies
        if(technologiesOrg.length > 0) {
            const technologies = (await Tables.utlTechnology()).Pointer.filter(tech => technologiesOrg.some(orgTech => orgTech.TechnologyID === tech.TechnologyID));
            const sortedTechnologies = sort(technologies, 'StartDate', 'desc');
            const techs: {
                ID: number;
                Name: string;
                Options: {
                    ID: number;
                    OptionHeader: string;
                    StartDate?: Date;
                    EndDate?: Date;
                }[];
            } = {
                ID: -2,
                Name: 'Technologies',
                Options: []
            };

            sortedTechnologies.forEach(tech => {
                techs.Options.push({
                    ID: tech.TechnologyID,
                    OptionHeader: tech.Technology,
                    StartDate: tech.StartDate,
                    EndDate: tech.EndDate
                });
            });
            if(sortedTechnologies.length > 0)
                subOptions.push(techs);
        }

        returnResult.SubOptions = subOptions;
    }
    return returnResult;
}

export {
    AcademicsGet,
    AcademicGet
};