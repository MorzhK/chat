import {DataSource, DataSourceOptions} from "typeorm";
import {User} from "../entities/user.entity";
import {SeederOptions} from "typeorm-extension";


const options: DataSourceOptions & SeederOptions = {
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "Dariya2012",
    database: "Messenger",
    synchronize: false,
    logging: true,
    entities: [User],

}
export const appDataSource = new DataSource(options);

