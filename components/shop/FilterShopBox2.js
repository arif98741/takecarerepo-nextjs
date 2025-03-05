import { Fragment } from 'react';

const FilterShopBox2 = ({ users }) => {
    return (
        <>
            {users?.length > 0 ? (
                users.map((user, i) => (
                    <Fragment key={i}>
                        <div className="shop-card mr-15">
                            <div className="shop-card__image">
                                <img
                                    src={user.profile_photo}
                                    alt={user.user_slug}
                                    className="img-fluid"
                                />
                            </div>
                            <div className="shop-card__info">
                                <h5 className="shop-card__name">{user.full_name}</h5>
                            </div>
                        </div>
                    </Fragment>
                ))
            ) : (
                <p>No users available for this expertise.</p>
            )}
        </>
    );
};

export default FilterShopBox2;
