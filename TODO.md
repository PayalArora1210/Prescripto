# Prescripto - Fix Postman “could not send request”

## Plan (what to do)
1. Update **Backend/server.js** to mount missing routers:
   - enable `doctorRouter` + `userRouter` imports
   - add `app.use('/api/doctor', doctorRouter)` and `app.use('/api/user', userRouter)`
2. Fix **Backend/controllers/adminController.js**:
   - change `addDoctor` signature to `(req, res)`
   - use the correct uploaded file field from multer (`req.file` not `req.imageFile`)
3. Test endpoints with Postman:
   - `GET /` (smoke test)
   - `POST /api/user/register` and `/api/user/login`
   - `POST /api/admin/add-doctor` using `multipart/form-data`
4. If still failing, check Postman URL/port + auth headers + Content-Type.

