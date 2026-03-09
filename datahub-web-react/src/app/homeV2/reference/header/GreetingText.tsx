import React from 'react';
import styled from 'styled-components';

import { useUserContext } from '@app/context/useUserContext';
import { useShowNavBarRedesign } from '@src/app/useShowNavBarRedesign';
import { useEntityRegistry } from '@app/useEntityRegistry';
import { PageTitle } from '@src/alchemy-components';

import { EntityType } from '@types';
import { getGreetingText } from '@src/astrolens-plugins/getGreetingText';

const TitleWrapper = styled.div`
    padding: 20px 20px 0 20px;
`;

const Text = styled.div`
    font-size: 20px;
    padding: 0 17px 19px 17px;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: end;
    width: auto;
    overflow: hidden;
`;

const Name = styled.div`
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const Role = styled.div`
    font-size: 12px;
`;

export const GreetingText = ({ role }: { role?: string | null }) => {
    const entityRegistry = useEntityRegistry();
    const userContext = useUserContext();
    const greetingText = getGreetingText();
    const { user } = userContext;

    const showNavBarRedesign = useShowNavBarRedesign();

    if (showNavBarRedesign) {
        return (
            <TitleWrapper>
                <PageTitle
                    title={`${greetingText}, ${entityRegistry.getDisplayName(EntityType.CorpUser, user)}`}
                    subTitle={role}
                />
            </TitleWrapper>
        );
    }

    return (
        <Text>
            {!!user && (
                <>
                    {greetingText},<Name>{entityRegistry.getDisplayName(EntityType.CorpUser, user)}!</Name>
                    {(role && <Role>{role}</Role>) || null}
                </>
            )}{' '}
        </Text>
    );
};
