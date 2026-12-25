import { BriefCardTile, BriefCardTileLayout, type InitialCardFetchType, type InitialTileFetchType } from '../../components/BriefCardTile/BriefCardTile';
import { usePortfolioSilentModel } from '../../components/Hooks/usePortfolioModel';
import usePortfolioCollection from '../../components/Hooks/usePortfolioCollection';

import HeaderText from '../../components/HeaderText/HeaderText';
import { useEffect } from 'react';
import { graduationPhoto } from '../highlights/dummyImg';
import { common } from '../../components/utils/common';

// #region types

// #endregion

const Academics: InitialTileFetchType[] = [
    {
        ID: 1,
        Name: 'NSBM Green University',
        StartDate: new Date('2021-05-01'),
        EndDate: new Date('2025-12-05'),
    },
    {
        ID: 2,
        Name: 'Java Institute',
        StartDate: new Date('2020-05-01'),
        EndDate: new Date('2025-12-05'),
    }
];

const SelectedAcademic: InitialCardFetchType = {
    ID: 1,
    Header: 'NSBM Green University',
    Img: graduationPhoto,
    SubHeaderID: 1,
    SubHeader: 'BSC(Hons) In Software Engineering',
    StartDate: new Date('2021-05-01'),
    EndDate: new Date('2025-12-05'),
    SubOptions: [
        {
            ID: 1,
            Name: 'Test Dummy',
            Options: [
                {
                    ID: 1,
                    OptionHeader: 'Test Option Header'
                },
                {
                    ID: 2,
                    OptionHeader: 'Test Option header 2'
                }
            ],
        }
    ],
};

const SelectedAcademic2: InitialCardFetchType = {
    ID: 2,
    Header: 'Java Institute',
    Img: graduationPhoto,
    SubHeaderID: 1,
    SubHeader: 'BSC(Hons) In Software Engineering',
    StartDate: new Date('2021-05-01'),
    EndDate: new Date('2025-12-05'),
    SubOptions: [
        {
            ID: 1,
            Name: 'Test Dummy',
            Options: [
                {
                    ID: 1,
                    OptionHeader: 'Test Option Header'
                },
                {
                    ID: 2,
                    OptionHeader: 'Test Option header 2'
                }
            ],
        }
    ],
};

// #region collections

async function fetchAcademics(): Promise<InitialTileFetchType[]> {
    return Academics;
}

async function fetchSelectedAcademic(Id: number): Promise<InitialCardFetchType> {
    switch(Id) {
        case 1:
            return SelectedAcademic;
        case 2:
            return SelectedAcademic2;
        default:
            throw new Error('Academic not found');
    }
}

// #endregion

// #region Layout
export default function AcademicLevel() {
    const academicSilentModel = usePortfolioSilentModel({
        model: {
            SelectedAcademicID: 0,
            BriefCardTile: new BriefCardTile(null),
        }
    });

    const academicsList = usePortfolioCollection({
        collection: null,
        helperAttributes: {
            name: 'Academic',
            fetchFn: fetchAcademics,
        },
    });

    const fetchSelectedAcademy = async (Id: number) => {
        const briefCardTile = academicSilentModel.binders.getValue('BriefCardTile');
        const academy = await common.fetchModel(() => fetchSelectedAcademic(Id));
        return briefCardTile.prepareCardOption(academy, {
            SubOptionsStyleOrder: ['dots']
        });
    };

    useEffect(() => {
        academicsList.helpers.doAnInitialFetch();
    }, [academicsList.helpers]);

    // if we got the academic list
    if(academicsList.collection && academicsList.collection.length > 0) {
        academicSilentModel.binders.setToModel('BriefCardTile', new BriefCardTile({
            TileOptions: academicsList.collection,
        }));

        const briefCardTile = academicSilentModel.binders.getValue('BriefCardTile');
        academicSilentModel.binders.setToModel('SelectedAcademicID', briefCardTile.initialTileId);
    }

    // if we have the academy then load the component
    let Academy = <></>;
    if (academicsList.collection && academicsList.collection.length > 0) {
        const briefCardTile = academicSilentModel.binders.getValue('BriefCardTile');
        Academy = <BriefCardTileLayout
            Tiles={briefCardTile.prepareTileOptions(academicsList.collection)}
            SelectedID={academicSilentModel.binders.getValue('SelectedAcademicID')}
            LoadCard={fetchSelectedAcademy}
            OnChangeSelectedID={fetchSelectedAcademy}
        />;
    }

    return <>
        <HeaderText title='Academic Achievements' alignment='middle' />
        {Academy}
    </>;
}
// #endregion