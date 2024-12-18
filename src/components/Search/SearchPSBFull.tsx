import React, {useContext, useEffect, useState} from 'react';
import {Button, Checkbox, FormControl, InputLabel, ListItemText, MenuItem, Select, TextField,} from "@mui/material";
import {MuzContext} from "../../utils/context";
import {allMaterials, categories} from "../../utils/constants";
import {PostT, QueryT} from "../../utils/types";
import {searchPost} from "../../features/api/postActions";
import searchPMResults from "./SearchPMResults";

const SearchPSBFull = () => {
        const {filterVertical, setFilterVertical} = useContext(MuzContext);

        // Individual States for Form Fields
        const [dateFrom, setDateFrom] = useState('');
        const [dateTo, setDateTo] = useState('');
        const [category, setCategory] = useState('');
        const [provenance, setProvenance] = useState('');
        const [materials, setMaterials] = useState<string[]>([]);
        const [creator, setCreator] = useState('');
        const [errorMessage, setErrorMessage] = useState<string | null>(null);
        const {searchResults, setSearchResults} = useContext(MuzContext);
        const [num,setNum]=useState(0);

        const handleApplyFilter = async () => {
            const query: QueryT = {
                dateFrom,
                dateTo,
                category,
                provenance,
                materials,
            };
            searchPost("title", true, query).then(setSearchResults);
        };


        const handleChange = (e: any) => {

            e.preventDefault()
            const query: QueryT = {
                dateFrom,
                dateTo,
                category,
                provenance,
                materials,
            };
            searchPost("title", true, query).then(setSearchResults);


        }
        const handleCancelFilters = () => {
            setDateFrom('');
            setDateTo('');
            setCategory("");
            setProvenance('');
            setMaterials([]);
            setCreator('');
            setSearchResults([]); // Clear search results if applicable
            setErrorMessage(null);
            searchPost("title", true, {})
                .then(setSearchResults);

        };

        return (
            <div className="card ms-3 shadow-lg">
                <div
                    className="card-header bg-primary btn text-white"
                    onClick={() => {
                        setFilterVertical(true);
                    }}
                >
                    <i className={`iconFilter fa fa-filter `}></i>
                    {" Hide Filter"}
                </div>

                <div className="card-body">
                    <TextField
                        fullWidth
                        label="From"
                        type="date"
                        value={dateFrom}
                        InputLabelProps={{shrink: true}}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="mb-3"
                    />

                    <TextField
                        fullWidth
                        label="To"
                        type="date"
                        value={dateTo}
                        InputLabelProps={{shrink: true}}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="mb-3"
                    />

                    <FormControl fullWidth className="mb-3">
                        <InputLabel id="category-label">Category</InputLabel>
                        <Select
                            labelId="category-label"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            {categories.map((cat) => (
                                <MenuItem key={cat.cat} value={cat.cat}>
                                    {cat.cat}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <TextField
                        fullWidth
                        label="Provenance"
                        value={provenance}
                        onChange={(e) => setProvenance(e.target.value)}
                        className="mb-3"
                    />

                    <FormControl fullWidth className="mb-3">
                        <InputLabel id="materials-label">Materials</InputLabel>
                        <Select
                            labelId="materials-label"
                            multiple
                            value={materials}
                            onChange={(e) => setMaterials(e.target.value as string[])}
                            renderValue={(selected) => selected.join(', ')}
                        >
                            {allMaterials.map((m: string) => (
                                <MenuItem key={m} value={m}>
                                    <Checkbox checked={materials.includes(m)}/>
                                    <ListItemText primary={m}/>
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <TextField
                        fullWidth
                        label="Creator"
                        value={creator}
                        onChange={(e) => setCreator(e.target.value)}
                        className="mb-3"
                    />

                    <div className="d-flex gap-2">
                        <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            onClick={handleApplyFilter}
                            // onChange={handleChange}
                        >
                            {`Apply`}
                        </Button>
                        <Button
                            variant="outlined"
                            color="secondary"
                            fullWidth
                            onClick={handleCancelFilters}
                        >
                            {`Cancel`}
                        </Button>
                    </div>

                    {errorMessage && <p className="text-danger mt-3">{errorMessage}</p>}
                </div>
            </div>
        );
    }
;

export default SearchPSBFull;
