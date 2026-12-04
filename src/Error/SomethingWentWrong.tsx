import React from 'react';

export const SomethingWentWrong: React.FC = () => {
  return (
    <>
      <h1 className="title">People Page</h1>
      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          <div className="column">
            <p data-cy="peopleLoadingError" className="box">
              Something went wrong
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
