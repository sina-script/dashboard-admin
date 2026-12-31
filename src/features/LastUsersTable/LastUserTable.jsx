import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { FiEdit3 } from "react-icons/fi";

import { users, usersTitle } from "../../data/users";
import Table from "../../components/commons/Table/Table";
import TableHead from "../../components/commons/Table/components/TableHead/TableHead";
import TableHeadCol from "../../components/commons/Table/components/TableHead/components/TableHeadCol/TableHeadCol";
import TableBody from "../../components/commons/Table/components/TableBody/TableBody";
import TableRow from "../../components/commons/Table/components/TableBody/components/TableRow/TableRow";
import TableBodyCol from "../../components/commons/Table/components/TableBody/components/TableBodyCol/TableBodyCol";
import RemoveUserBtn from "../../components/commons/Modal/components/RemoveUserBtn/RemoveUserBtn";
import styles from "./LastUserTable.module.css";
import { useState } from "react";

function LastUserTable() {
  const [mainUsers, setMainUsers] = useState([...users]);

  const LastUsersButton = () => {
    return (
      <Link to="/users" className={styles.showAllBtn}>
        <span>Show All Users</span>
        <FaArrowRightLong className={styles.btnIcon} aria-hidden="true" />
      </Link>
    );
  };

  const removeUser = (userId) => {
    const newMainUsers = mainUsers.filter((user) => {
      return user.id != userId;
    });

    setMainUsers(newMainUsers);
  };

  return (
    <div className={styles.usersTableWrapper}>
      <Table title="Last Users" button={LastUsersButton}>
        <div className={styles.tableScroll} dir="ltr">
          <div className={styles.tableGrid}>
            <TableHead>
              {usersTitle.map((title) => (
                <TableHeadCol
                  key={title}
                  align={
                    title === "First Name" || title === "Last Name"
                      ? "start"
                      : "center"
                  }
                >
                  {title}
                </TableHeadCol>
              ))}
            </TableHead>

            <TableBody>
              {mainUsers.slice(0, 5).map((user) => (
                <TableRow key={user.id}>

                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span className={styles.idBadge}>{user.id}</span>
                    </div>
                  </TableBodyCol>

                  <TableBodyCol>
                    <span className={styles.userName} title={user.firstname}>
                      {user.firstname}
                    </span>
                  </TableBodyCol>


                  <TableBodyCol>
                    <span className={styles.userName} title={user.lastname}>
                      {user.lastname}
                    </span>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span className={styles.userAge}>{user.age}</span>
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span className={styles.roleBadge} data-role={user.role}>
                        {user.role}
                      </span>
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <div className={styles.avatarFrame}>
                        {user.image ? (
                          <img
                            src={user.image}
                            alt=""
                            className={styles.avatar}
                            loading="lazy"
                          />
                        ) : (
                          <span aria-hidden="true">{user.firstname?.[0]}</span>
                        )}
                      </div>
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <RemoveUserBtn
                        handler={() => removeUser(user.id)}
                        user={user}
                      />
                    </div>
                  </TableBodyCol>
                </TableRow>
              ))}
            </TableBody>
          </div>
        </div>
      </Table>
    </div>
  );
}

export default LastUserTable;
